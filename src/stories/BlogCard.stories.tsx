import type { Meta, StoryObj } from '@storybook/nextjs';
import BlogCard from '@/components/ui/BlogCard';
import type { MdxPost } from '@/content/blog';

const baseMockPost: MdxPost = {
  slug: 'building-ai-agents-with-ollama',
  title: 'Building Local AI Agents with Ollama and Python',
  excerpt:
    'How to orchestrate multiple LLM-powered agents locally — no cloud costs, full privacy, and surprising capability.',
  date: '2026-05-10',
  readingTime: 6,
  tags: ['AI', 'Python', 'Ollama'],
  featured: false,
  content: '',
};

const meta = {
  title: 'UI/BlogCard',
  component: BlogCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    post: baseMockPost,
    index: 0,
  },
} satisfies Meta<typeof BlogCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Featured: Story = {
  args: {
    post: {
      ...baseMockPost,
      slug: 'featured-post',
      title: 'IoT Real-Time Data Pipelines: MQTT + InfluxDB + Grafana',
      excerpt:
        'A practical guide to building industrial-grade sensor data pipelines from embedded hardware to live dashboards.',
      tags: ['IoT', 'MQTT', 'InfluxDB'],
      featured: true,
    },
  },
};

export const LongTitle: Story = {
  args: {
    post: {
      ...baseMockPost,
      slug: 'long-title-post',
      title: 'Full-Stack Architecture: Making the Right Technology Choices for Modern Applications at Scale',
      excerpt: 'A decision framework for choosing databases, APIs, and deployment strategies — based on real project lessons.',
      tags: ['Architecture', 'TypeScript', 'Next.js'],
    },
  },
};

export const ManyTags: Story = {
  args: {
    post: {
      ...baseMockPost,
      slug: 'many-tags-post',
      title: 'Full-Stack Platform Engineering with Many Technologies',
      excerpt: 'This post covers many technologies — only the first three tags should be visible on the card.',
      tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
    },
  },
};

export const LoadingIndex2: Story = {
  args: {
    index: 2,
    post: {
      ...baseMockPost,
      slug: 'delayed-animation-post',
      title: 'Delayed Animation at Index 2',
      excerpt: 'This card has a delayed entrance animation because index is set to 2.',
    },
  },
};
