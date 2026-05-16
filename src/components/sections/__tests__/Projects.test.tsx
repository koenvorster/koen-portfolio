import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { Projects } from '../Projects';

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------
jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

jest.mock('@/lib/locale', () => ({
  getServerLocale: jest.fn().mockResolvedValue('nl'),
}));

jest.mock('@/lib/github', () => ({
  getPinnedRepos: jest.fn().mockResolvedValue([]),
}));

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

jest.mock('@/content/projects', () => {
  const projects = [
    {
      id: 'project-1',
      title: 'AI Portfolio Builder',
      description: 'Portfolio generator using AI.',
      tags: ['AI', 'Next.js'],
      featured: true,
    },
  ];
  return {
    getLocalizedProjects: () => projects,
    projects,
  };
});

jest.mock('@/components/common/LocaleProvider', () => {
  const { getSiteCopy } = jest.requireActual('@/content/siteCopy');
  return {
    useLocale: () => ({
      locale: 'nl',
      copy: getSiteCopy('nl'),
    }),
  };
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('Projects section', () => {
  it('renders the section with id="projects"', async () => {
    const component = await Projects();
    const { container } = renderWithProviders(<>{component}</>);
    expect(container.querySelector('#projects')).toBeInTheDocument();
  });

  it('renders the projects heading', async () => {
    const component = await Projects();
    renderWithProviders(<>{component}</>);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('renders the project title', async () => {
    const component = await Projects();
    renderWithProviders(<>{component}</>);
    expect(screen.getByText('AI Portfolio Builder')).toBeInTheDocument();
  });
});
