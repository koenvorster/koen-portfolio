import { Locale } from '@/content/siteCopy';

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
    role: 'Founder & AI Consultant',
    company: 'Vorsters NV',
    description:
      'Founded Vorsters NV, a tech consultancy specialised in AI agent workflows, quality automation and IoT architecture for Belgian SMEs.',
  },
  {
    period: '2022 – 2024',
    role: 'Software Engineer & IoT Developer',
    company: 'Various Clients',
    description:
      'Built full-stack web applications, REST APIs and IoT data pipelines for various clients. Specialised in real-time systems and embedded devices.',
  },
  {
    period: '2020 – 2022',
    role: 'Bachelor Electronics-ICT',
    company: 'Thomas More Geel',
    description:
      'Bachelor programme at Thomas More Geel. Internship: digital twin development with MQTT controllers and real-time sensor data processing.',
  },
];

export const aboutStats: StatItem[] = [
  { label: 'Years Experience', value: '4+' },
  { label: 'Projects Delivered', value: '15+' },
  { label: 'Tech Stack Items', value: '10+' },
  { label: 'Passion', value: '∞' },
];

const localizedTimeline: Record<Locale, TimelineEntry[]> = {
  en: timeline,
  nl: [
    {
      period: '2024 - heden',
      role: 'Oprichter & AI Consultant',
      company: 'Vorsters NV',
      description:
        'Oprichter van Vorsters NV, een tech-consultancy gespecialiseerd in AI-agentworkflows, kwaliteitsautomatisering en IoT-architectuur voor Belgische KMO\'s.',
    },
    {
      period: '2022 - 2024',
      role: 'Software Engineer & IoT Developer',
      company: 'Diverse klanten',
      description:
        'Full-stack webapplicaties, REST API\'s en IoT-datapipelines gebouwd voor diverse klanten. Specialisatie in realtime systemen en embedded devices.',
    },
    {
      period: '2020 - 2022',
      role: 'Bachelor Elektronica-ICT',
      company: 'Thomas More Geel',
      description:
        'Bacheloropleiding aan Thomas More Geel. Stage: digital twin ontwikkeling met MQTT-controllers en realtime sensordata verwerking.',
    },
  ],
};

export function getTimeline(locale: Locale): TimelineEntry[] {
  return localizedTimeline[locale];
}

export function getAboutStats(locale: Locale, labels: [string, string, string, string]): StatItem[] {
  const baseStats = locale === 'nl' ? aboutStats : aboutStats;

  return baseStats.map((stat, index) => ({
    ...stat,
    label: labels[index],
  }));
}
