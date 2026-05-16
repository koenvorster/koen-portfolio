import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import BlogCard from '../BlogCard';
import type { MdxPost } from '@/content/blog';

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------
jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------
const mockPost: MdxPost = {
  slug: 'test-post',
  title: 'Test Blog Post',
  excerpt: 'This is a test excerpt for the blog post.',
  date: '2026-05-01',
  readingTime: 5,
  tags: ['AI', 'TypeScript', 'Testing'],
  featured: false,
  content: '',
};

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('BlogCard', () => {
  it('renders the post title', () => {
    renderWithProviders(<BlogCard post={mockPost} />);
    expect(screen.getByText('Test Blog Post')).toBeInTheDocument();
  });

  it('renders excerpt text', () => {
    renderWithProviders(<BlogCard post={mockPost} />);
    expect(screen.getByText('This is a test excerpt for the blog post.')).toBeInTheDocument();
  });

  it('renders the first 3 tags', () => {
    renderWithProviders(<BlogCard post={mockPost} />);
    expect(screen.getByText('AI')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Testing')).toBeInTheDocument();
  });

  it('renders reading time', () => {
    renderWithProviders(<BlogCard post={mockPost} />);
    expect(screen.getByText(/5 min/)).toBeInTheDocument();
  });

  it('title link points to /blog/test-post', () => {
    renderWithProviders(<BlogCard post={mockPost} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/nl/blog/test-post');
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<BlogCard post={mockPost} />);
    await checkA11y(container);
  });
});
