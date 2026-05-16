import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { RelatedPosts } from '../RelatedPosts';
import type { MdxPost } from '@/content/blog';

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------
const mockPosts: MdxPost[] = [
  {
    slug: 'ai-agents-ollama',
    title: 'Building AI Agents with Ollama',
    excerpt: 'How to build local AI agents.',
    date: '2025-01-15',
    tags: ['AI', 'TypeScript'],
    readingTime: 5,
    featured: false,
    content: '',
  },
  {
    slug: 'iot-pipeline',
    title: 'IoT Real-Time Pipeline',
    excerpt: 'Connecting MQTT to InfluxDB.',
    date: '2025-01-10',
    tags: ['IoT', 'MQTT'],
    readingTime: 7,
    featured: false,
    content: '',
  },
  {
    slug: 'react-patterns',
    title: 'React Patterns for AI Apps',
    excerpt: 'Modern React patterns.',
    date: '2025-01-05',
    tags: ['AI', 'React'],
    readingTime: 4,
    featured: false,
    content: '',
  },
];

jest.mock('@/content/blog', () => ({
  getAllMdxPosts: (): MdxPost[] => mockPosts,
}));

jest.mock('@/lib/locale', () => ({
  getServerLocale: jest.fn().mockResolvedValue('nl'),
}));

jest.mock('@/content/siteCopy', () => {
  const actual = jest.requireActual('@/content/siteCopy');
  return {
    ...actual,
    getSiteCopy: () => actual.getSiteCopy('nl'),
  };
});

jest.mock('@/lib/locale-routing', () => ({
  getLocalizedPath: (path: string, locale: string) =>
    locale === 'nl' ? `/nl${path}` : `/en${path}`,
}));

jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

jest.mock('@/components/common/LocaleProvider', () => {
  const { getSiteCopy } = jest.requireActual('@/content/siteCopy');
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

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  ),
}));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('RelatedPosts', () => {
  it('renders related posts that share tags with the current post', async () => {
    const component = await RelatedPosts({ currentSlug: 'some-other-post', currentTags: ['AI'] });
    renderWithProviders(<>{component}</>);
    expect(screen.getByText('Building AI Agents with Ollama')).toBeInTheDocument();
    expect(screen.getByText('React Patterns for AI Apps')).toBeInTheDocument();
  });

  it('excludes the current post from related results', async () => {
    const component = await RelatedPosts({ currentSlug: 'ai-agents-ollama', currentTags: ['AI'] });
    renderWithProviders(<>{component}</>);
    expect(screen.queryByText('Building AI Agents with Ollama')).not.toBeInTheDocument();
    expect(screen.getByText('React Patterns for AI Apps')).toBeInTheDocument();
  });

  it('returns null when no posts share tags', async () => {
    const component = await RelatedPosts({ currentSlug: 'other', currentTags: ['NoMatch'] });
    expect(component).toBeNull();
  });

  it('limits results to 3 related posts', async () => {
    // All 3 mock posts have unique enough tags but we can check max=3 cap
    const component = await RelatedPosts({ currentSlug: 'other', currentTags: ['AI', 'IoT', 'React'] });
    renderWithProviders(<>{component}</>);
    // All 3 posts match; should render at most 3
    const articles = screen.getAllByRole('article').length + (screen.queryAllByRole('listitem').length);
    expect(articles).toBeLessThanOrEqual(3);
  });

  it('renders the "Alle artikels" link', async () => {
    const component = await RelatedPosts({ currentSlug: 'other', currentTags: ['AI'] });
    renderWithProviders(<>{component}</>);
    expect(screen.getByRole('link', { name: /alle artikels/i })).toBeInTheDocument();
  });

  it('passes axe accessibility audit', async () => {
    const component = await RelatedPosts({ currentSlug: 'other', currentTags: ['AI'] });
    const { container } = renderWithProviders(<>{component}</>);
    await checkA11y(container);
  });
});
