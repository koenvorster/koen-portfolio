import type { Meta, StoryObj } from '@storybook/nextjs';
import { ProjectCard } from '@/components/ui/ProjectCard';

const meta = {
  title: 'UI/ProjectCard',
  component: ProjectCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    index: 0,
    project: {
      id: 'portfolio',
      title: 'Portfolio Website',
      description: 'A modern portfolio built with Next.js, TypeScript, and Tailwind CSS. Features dark mode, animations, and a contact form.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      github: 'https://github.com/koenvorsters/portfolio',
      link: 'https://koenvorsters.dev',
      image: undefined,
      featured: true,
    },
  },
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithImage: Story = {
  args: {
    project: {
      id: 'ai-dashboard',
      title: 'AI Dashboard',
      description: 'Real-time AI monitoring dashboard with WebSocket integration and live charts.',
      tags: ['React', 'Python', 'WebSockets', 'TensorFlow'],
      github: 'https://github.com/koenvorsters/ai-dashboard',
      link: 'https://ai-dashboard.demo',
      image: '/og-image.png',
      featured: true,
    },
  },
};

export const NoLinks: Story = {
  args: {
    project: {
      id: 'internal-tool',
      title: 'Internal Tool',
      description: 'A private internal tool — no public repository or live demo available.',
      tags: ['Vue.js', 'Node.js', 'PostgreSQL'],
      github: undefined,
      link: undefined,
      image: undefined,
      featured: false,
    },
  },
};

export const ManyTags: Story = {
  args: {
    index: 2,
    project: {
      id: 'full-stack-platform',
      title: 'Full-Stack Platform',
      description: 'A comprehensive full-stack platform with microservices architecture.',
      tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'Terraform', 'AWS'],
      github: 'https://github.com/koenvorsters/platform',
      link: undefined,
      image: undefined,
      featured: false,
    },
  },
};

export const LongDescription: Story = {
  args: {
    project: {
      id: 'iot-hub',
      title: 'IoT Smart Home System',
      description: 'A comprehensive IoT platform for smart home automation. Integrates with over 50 smart devices, provides real-time monitoring, predictive energy usage, and AI-powered scene recommendations based on behavioral patterns. Built with a microservices architecture for maximum scalability.',
      tags: ['IoT', 'MQTT', 'Python', 'React', 'InfluxDB'],
      github: 'https://github.com/koenvorsters/iot-hub',
      link: 'https://iot-hub.demo',
      image: undefined,
      featured: true,
    },
  },
};
