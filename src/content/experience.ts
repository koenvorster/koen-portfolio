export interface TimelineEntry {
  period: string;
  role: string;
  company: string;
  description: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export const timeline: TimelineEntry[] = [
  {
    period: '2024 – Present',
    role: 'Freelance Product Engineer',
    company: 'Self-employed',
    description:
      'AI agent development, full-stack consulting, IoT system design for Belgian SMEs.',
  },
  {
    period: '2022 – 2024',
    role: 'Software Engineer',
    company: 'Various Clients',
    description:
      'Built and maintained web applications, REST APIs, and IoT data pipelines.',
  },
  {
    period: '2020 – 2022',
    role: 'Bachelor Electronic-ICT',
    company: 'Thomas More',
    description:
      'Specialisation in embedded systems, networking, and software development.',
  },
];

export const aboutStats: StatItem[] = [
  { label: 'Years Experience', value: '4+' },
  { label: 'Projects Delivered', value: '15+' },
  { label: 'Tech Stack Items', value: '10+' },
  { label: 'Passion', value: '∞' },
];
