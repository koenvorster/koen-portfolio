export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  image?: string;
  featured: boolean;
  githubRepo?: string;
}

export const projects: Project[] = [
  {
    id: 'vorstersnv-platform',
    title: 'VorstersNV Platform',
    description: 'Full-stack web platform with FastAPI backend, Next.js frontend, PostgreSQL database, Keycloak auth, analytics dashboard and AI-agent integration via Ollama. Deployed via Docker Compose.',
    tags: ['Python', 'Next.js', 'PostgreSQL', 'Docker', 'AI', 'Keycloak'],
    featured: true,
    github: 'https://github.com/koenvorsters/Personal_project_VorstersNV',
    image: '/ai-systeem-architectuur.png',
    githubRepo: 'Personal_project_VorstersNV',
  },
  {
    id: 'ai-agent-orchestrator',
    title: 'AI Agent Orchestrator',
    description: 'Modular multi-agent system for customer service automation, SEO optimisation, and automatic product descriptions using local LLMs. YAML-driven agent configuration with a control layer.',
    tags: ['Python', 'Ollama', 'LLM', 'YAML', 'Agents', 'FastAPI'],
    featured: true,
    image: '/ai-gedreven-softwareontwikkeling.png',
  },
  {
    id: 'iot-data-pipeline',
    title: 'IoT Data Pipeline',
    description: 'Real-time sensor data processing with embedded devices, MQTT protocols, InfluxDB time-series storage, and interactive cloud dashboards. Designed for industrial monitoring use cases.',
    tags: ['IoT', 'Embedded C', 'MQTT', 'Python', 'InfluxDB', 'Grafana'],
    featured: true,
  },
  {
    id: 'portfolio-website',
    title: 'This Portfolio',
    description: 'Modern developer portfolio built with Next.js 16, TypeScript, and Tailwind CSS. Features dark/light mode, 74 unit tests, Playwright E2E, Storybook component library, and a full CI/CD pipeline.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Jest', 'Playwright', 'Storybook'],
    featured: true,
    github: 'https://github.com/koenvorsters/portfolio',
    link: 'https://koenvorsters.dev',
    githubRepo: 'portfolio',
  },
];
