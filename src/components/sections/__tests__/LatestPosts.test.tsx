import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { LatestPosts } from '../LatestPosts';
import type { MdxPost } from '@/content/blog';

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------
jest.mock('@/content/blog', () => ({
  getAllMdxPosts: (): MdxPost[] => [
    {
      slug: 'test-post-1',
      title: 'Building AI Agents with Ollama',
      excerpt: 'How to build local AI agents.',
      date: '2025-01-15',
      tags: ['AI', 'Ollama'],
      readingTime: 5,
      featured: false,
      content: '',
    },
    {
      slug: 'test-post-2',
      title: 'IoT Real-Time Pipeline',
      excerpt: 'Connecting MQTT to InfluxDB.',
      date: '2025-01-10',
      tags: ['IoT', 'MQTT'],
      readingTime: 7,
      featured: false,
      content: '',
    },
  ],
}));

jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

jest.mock('@/components/common/LocaleProvider', () => {
  const { getSiteCopy } = require('@/content/siteCopy');

  return {
    useLocale: () => ({
      locale: 'nl',
      copy: getSiteCopy('nl'),
    }),
  };
});

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('LatestPosts section', () => {
  it('renders the section heading "Laatste Artikels"', () => {
    renderWithProviders(<LatestPosts />);
    expect(screen.getByRole('heading', { name: /laatste artikels/i })).toBeInTheDocument();
  });

  it('renders "Alle artikels" link to /blog', () => {
    renderWithProviders(<LatestPosts />);
    const links = screen.getAllByRole('link', { name: /alle artikels/i });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute('href', '/nl/blog');
  });

  it('renders at least one post title', () => {
    renderWithProviders(<LatestPosts />);
    expect(screen.getByText('Building AI Agents with Ollama')).toBeInTheDocument();
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<LatestPosts />);
    await checkA11y(container);
  });
});
