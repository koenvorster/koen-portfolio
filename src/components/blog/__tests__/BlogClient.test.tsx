import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/tests/render-helpers';
import type { MdxPost } from '@/content/blog';
import BlogClient from '../BlogClient';

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------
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

const mockReplace = jest.fn();
let mockActiveTag: string | null = null;

jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: mockReplace }),
  useSearchParams: () => ({ get: () => mockActiveTag }),
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const initialPosts: MdxPost[] = [
  {
    slug: 'designing-agentic-workflows-for-smes',
    title: 'Designing Agentic Workflows for SMEs',
    excerpt: 'A practical framework for turning AI ideas into production-ready workflows for customer service, QA, and decision support.',
    date: '2026-05-15',
    readingTime: 7,
    tags: ['AI', 'Agents', 'SME', 'Automation', 'Architecture'],
    featured: true,
    content: '',
  },
  {
    slug: 'building-ai-agents-with-ollama',
    title: 'Building Local AI Agents with Ollama and Python',
    excerpt: 'How to orchestrate multiple LLM-powered agents locally — no cloud costs, full privacy, and surprising capability.',
    date: '2026-05-10',
    readingTime: 6,
    tags: ['AI', 'Python', 'Ollama', 'LLM', 'Agents'],
    featured: true,
    content: '',
  },
  {
    slug: 'iot-realtime-pipeline-mqtt-influxdb',
    title: 'IoT Real-Time Data Pipelines: MQTT + InfluxDB + Grafana',
    excerpt: 'A practical guide to building industrial-grade sensor data pipelines from embedded hardware to live dashboards.',
    date: '2026-04-22',
    readingTime: 7,
    tags: ['IoT', 'MQTT', 'InfluxDB', 'Python', 'Grafana', 'Embedded'],
    featured: true,
    content: '',
  },
];
const allTags = [...new Set(initialPosts.flatMap((post) => post.tags))];

function renderBlogClient() {
  return renderWithProviders(
    <BlogClient initialPosts={initialPosts} allTags={allTags} />,
  );
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('BlogClient', () => {
  beforeEach(() => {
    mockActiveTag = null;
    mockReplace.mockClear();
  });

  it('renders "Alle artikels" heading when no tag is active', () => {
    renderBlogClient();
    expect(screen.getByRole('heading', { name: /alle artikels/i })).toBeInTheDocument();
  });

  it('renders all posts when no tag filter is active', () => {
    renderBlogClient();
    for (const post of initialPosts) {
      expect(screen.getByText(post.title)).toBeInTheDocument();
    }
  });

  it('renders "Alles" button in active state when no tag selected', () => {
    renderBlogClient();
    const allButton = screen.getByRole('button', { name: /^alles$/i });
    expect(allButton.className).toContain('bg-accent');
  });

  it('renders tag buttons for all unique tags from the provided posts', () => {
    renderBlogClient();
    for (const tag of allTags) {
      expect(screen.getByRole('button', { name: tag })).toBeInTheDocument();
    }
  });

  it('clicking a tag calls router.replace with ?tag=', async () => {
    const user = userEvent.setup();
    renderBlogClient();
    const firstTag = allTags[0];
    await user.click(screen.getByRole('button', { name: firstTag }));
    expect(mockReplace).toHaveBeenCalledWith(`/nl/blog?tag=${encodeURIComponent(firstTag)}`);
  });

  it('clicking the active tag clears the filter', async () => {
    mockActiveTag = 'AI';
    const user = userEvent.setup();
    renderBlogClient();
    await user.click(screen.getByRole('button', { name: 'AI' }));
    expect(mockReplace).toHaveBeenCalledWith('/nl/blog');
  });
});
