import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { ProjectsClient } from '../ProjectsClient';
import type { Project } from '@/content/projects';

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------
jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  ),
}));

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

jest.mock('@/components/icons/BrandIcons', () => ({
  GithubIcon: ({ className }: { className?: string }) => <svg aria-label="GitHub" className={className} />,
}));

jest.mock('@/components/common/LocaleProvider', () => {
  const { getSiteCopy } = require('@/content/siteCopy');
  return {
    useLocale: () => ({
      locale: 'nl',
      copy: getSiteCopy('nl'),
    }),
  };
});

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------
const projectA: Project = {
  id: 'project-a',
  title: 'Project Alpha',
  description: 'Description of project alpha.',
  tags: ['React', 'TypeScript'],
  featured: true,
};

const projectB: Project = {
  id: 'project-b',
  title: 'Project Beta',
  description: 'Description of project beta.',
  tags: ['Python', 'AI'],
  featured: true,
};

const allTags = ['AI', 'Python', 'React', 'TypeScript'];

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('ProjectsClient', () => {
  it('renders the section title and description', () => {
    renderWithProviders(
      <ProjectsClient
        title="Mijn projecten"
        description="Een overzicht van mijn werk."
        allProjects={[projectA, projectB]}
        allTags={allTags}
      />
    );
    expect(screen.getByRole('heading', { name: /mijn projecten/i })).toBeInTheDocument();
    expect(screen.getByText(/een overzicht van mijn werk/i)).toBeInTheDocument();
  });

  it('renders all projects by default', () => {
    renderWithProviders(
      <ProjectsClient
        title="Projecten"
        description="Beschrijving."
        allProjects={[projectA, projectB]}
        allTags={allTags}
      />
    );
    expect(screen.getByText('Project Alpha')).toBeInTheDocument();
    expect(screen.getByText('Project Beta')).toBeInTheDocument();
  });

  it('renders a filter button for each tag', () => {
    renderWithProviders(
      <ProjectsClient
        title="Projecten"
        description="Beschrijving."
        allProjects={[projectA, projectB]}
        allTags={allTags}
      />
    );
    for (const tag of allTags) {
      expect(screen.getByRole('button', { name: tag })).toBeInTheDocument();
    }
  });

  it('filters projects when a tag button is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <ProjectsClient
        title="Projecten"
        description="Beschrijving."
        allProjects={[projectA, projectB]}
        allTags={allTags}
      />
    );
    await user.click(screen.getByRole('button', { name: 'React' }));
    expect(screen.getByText('Project Alpha')).toBeInTheDocument();
    expect(screen.queryByText('Project Beta')).not.toBeInTheDocument();
  });

  it('shows all projects when "Alles" button is clicked after filtering', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <ProjectsClient
        title="Projecten"
        description="Beschrijving."
        allProjects={[projectA, projectB]}
        allTags={allTags}
      />
    );
    await user.click(screen.getByRole('button', { name: 'AI' }));
    await user.click(screen.getByRole('button', { name: /alles/i }));
    expect(screen.getByText('Project Alpha')).toBeInTheDocument();
    expect(screen.getByText('Project Beta')).toBeInTheDocument();
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(
      <ProjectsClient
        title="Projecten"
        description="Beschrijving."
        allProjects={[projectA, projectB]}
        allTags={allTags}
      />
    );
    await checkA11y(container);
  });
});
