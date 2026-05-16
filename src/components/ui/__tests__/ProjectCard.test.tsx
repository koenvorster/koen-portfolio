import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { ProjectCard } from '../ProjectCard';
import type { Project } from '@/content/projects';

// Mock framer-motion
jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

// Mock Next.js Image
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  ),
}));

// Mock brand icons
jest.mock('@/components/icons/BrandIcons', () => ({
  GithubIcon: ({ className }: { className?: string }) => <svg aria-label="GitHub" className={className} />,
}));

const baseProject: Project = {
  id: 'test-project',
  title: 'Test Project',
  description: 'A test project description with enough content.',
  tags: ['React', 'TypeScript'],
  featured: true,
};

describe('ProjectCard', () => {
  it('renders the project title', () => {
    renderWithProviders(<ProjectCard project={baseProject} index={0} />);
    expect(screen.getByRole('heading', { name: /test project/i })).toBeInTheDocument();
  });

  it('renders the project description', () => {
    renderWithProviders(<ProjectCard project={baseProject} index={0} />);
    expect(screen.getByText(/a test project description/i)).toBeInTheDocument();
  });

  it('renders all tags', () => {
    renderWithProviders(<ProjectCard project={baseProject} index={0} />);
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('shows GitHub link when github prop is provided', () => {
    const project = { ...baseProject, github: 'https://github.com/test/repo' };
    renderWithProviders(<ProjectCard project={project} index={0} />);
    const githubLink = screen.getByTitle('View GitHub');
    expect(githubLink).toHaveAttribute('href', 'https://github.com/test/repo');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('hides GitHub link when github prop is absent', () => {
    renderWithProviders(<ProjectCard project={baseProject} index={0} />);
    expect(screen.queryByTitle('View GitHub')).not.toBeInTheDocument();
  });

  it('shows live demo link when link prop is provided', () => {
    const project = { ...baseProject, link: 'https://example.com' };
    renderWithProviders(<ProjectCard project={project} index={0} />);
    const demoLink = screen.getByTitle('Live Demo');
    expect(demoLink).toHaveAttribute('href', 'https://example.com');
  });

  it('hides live demo link when link prop is absent', () => {
    renderWithProviders(<ProjectCard project={baseProject} index={0} />);
    expect(screen.queryByTitle('Live Demo')).not.toBeInTheDocument();
  });

  it('renders project image with project title as alt text', () => {
    const project = { ...baseProject, image: '/test-image.png' };
    renderWithProviders(<ProjectCard project={project} index={0} />);
    expect(screen.getByAltText('Test Project')).toBeInTheDocument();
  });

  it('does not render image when image prop is absent', () => {
    renderWithProviders(<ProjectCard project={baseProject} index={0} />);
    expect(screen.queryByAltText('Test Project')).not.toBeInTheDocument();
  });

  it('shows YouTube demo link when videoId is provided', () => {
    const project = { ...baseProject, videoId: 'C3b6WFI4des' };
    renderWithProviders(<ProjectCard project={project} index={0} />);
    const demoLink = screen.getByRole('link', { name: /watch demo video for test project/i });
    expect(demoLink).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=C3b6WFI4des',
    );
    expect(demoLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('hides YouTube demo link when videoId is absent', () => {
    renderWithProviders(<ProjectCard project={baseProject} index={0} />);
    expect(screen.queryByRole('link', { name: /watch demo video/i })).not.toBeInTheDocument();
  });

  it('passes axe accessibility audit', async () => {
    const project = { ...baseProject, github: 'https://github.com/test/repo' };
    const { container } = renderWithProviders(<ProjectCard project={project} index={0} />);
    await checkA11y(container);
  });
});
