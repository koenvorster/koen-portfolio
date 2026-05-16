import { Locale } from '@/content/siteCopy';

export interface CaseStudyTechDetail {
  name: string;
  description: string;
}

export interface CaseStudy {
  problem: string;
  solution: string;
  role: string;
  outcomes: string[];
  techDetails: CaseStudyTechDetail[];
}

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
  videoId?: string;
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    id: 'smarthome-knx',
    title: 'Smarthome KNX Automatisatie',
    description:
      'DIY KNX-module die integreert met OpenHab 2.0, Siri en Google Home voor volledige smarthome automatisatie. Eigen hardware-module ontworpen en geprogrammeerd, gekoppeld aan voice assistants en een open-source home automation platform.',
    tags: ['KNX', 'OpenHab', 'IoT', 'Embedded C', 'Smarthome', 'Hardware'],
    featured: true,
    videoId: 'C3b6WFI4des',
    image: '/ai-systeem-architectuur.png',
    caseStudy: {
      problem:
        'Commerciële KNX-software kost duizenden euro en biedt geen open integratie met moderne voice assistants. Het doel was een volledig geautomatiseerd smarthome zonder vendor lock-in.',
      solution:
        'Eigen KNX-module ontworpen op basis van Embedded C, gekoppeld aan OpenHab 2.0 als centrale hub. Via de OpenHab REST API werden Siri Shortcuts en Google Home Routines aangestuurd. Alle logica draait lokaal — geen cloud dependency.',
      role: 'Solo hardware- en software-engineer: PCB-ontwerp, firmware, integratie en automatiseringslogica.',
      outcomes: [
        'Volledige smarthome automatisatie zonder commerciële licentiekosten',
        'Voice control via Siri én Google Home vanuit één centrale hub',
        'Lokale verwerking: geen cloudafhankelijkheid, snellere responstijden',
        'Demo gepubliceerd op YouTube met meer dan 1 000 weergaven',
      ],
      techDetails: [
        { name: 'KNX Protocol', description: 'Industrieel busprotocol voor domotica — betrouwbaar en gebouwnorm.' },
        { name: 'OpenHab 2.0', description: 'Open-source home automation platform als centrale rule engine.' },
        { name: 'Embedded C', description: 'Firmware voor de zelfontworpen KNX-module op microcontroller.' },
        { name: 'Siri Shortcuts & Google Home', description: 'Voice assistant integratie via REST triggers.' },
      ],
    },
  },
  {
    id: 'vorstersnv-platform',
    title: 'VorstersNV Platform',
    description: 'Full-stack web platform with FastAPI backend, Next.js frontend, PostgreSQL database, Keycloak auth, analytics dashboard and AI-agent integration via Ollama. Deployed via Docker Compose.',
    tags: ['Python', 'Next.js', 'PostgreSQL', 'Docker', 'AI', 'Keycloak'],
    featured: true,
    github: 'https://github.com/koenvorsters/Personal_project_VorstersNV',
    image: '/ai-systeem-architectuur.png',
    githubRepo: 'Personal_project_VorstersNV',
    caseStudy: {
      problem:
        'Als freelance consultant had ik nood aan een intern platform: offertes, klantbeheer, BI en een AI-assistentlaag — alles in eigen beheer, zonder afhankelijkheid van SaaS-tools.',
      solution:
        'Volledig zelfgebouwd platform op Docker Compose: FastAPI-backend met gestructureerde API routes, Next.js-frontend met server-side rendering, PostgreSQL voor persistentie, Keycloak voor enterprise-grade auth en Ollama voor lokale LLM-integratie.',
      role: 'Sole architect en full-stack engineer: ontwerp, implementatie, deployment en onderhoud.',
      outcomes: [
        'Operationeel intern bedrijfsplatform met offerte- en klantbeheer',
        'AI-agent beschikbaar als interne assistent via Ollama + LLaMA',
        'BI-dashboard met realtime KPIs over projecten en omzet',
        'Volledig self-hosted: geen SaaS-kosten, volledige datacontrole',
      ],
      techDetails: [
        { name: 'FastAPI', description: 'Python-backend met asynchroon I/O, automatische OpenAPI-documentatie.' },
        { name: 'Next.js + TypeScript', description: 'Server-side rendering, App Router, strikte typing.' },
        { name: 'PostgreSQL', description: 'Relationele database voor klanten, offertes en transacties.' },
        { name: 'Keycloak', description: 'Enterprise identity provider met OAuth2/OIDC en RBAC.' },
        { name: 'Ollama + LLaMA', description: 'Lokale LLM-inferentie zonder cloudkosten of datalekkage.' },
        { name: 'Docker Compose', description: 'Multi-service orchestratie voor reproduceerbare deploys.' },
      ],
    },
  },
  {
    id: 'ai-agent-orchestrator',
    title: 'AI Agent Orchestrator',
    description: 'Modular multi-agent system for customer service automation, SEO optimisation, and automatic product descriptions using local LLMs. YAML-driven agent configuration with a control layer.',
    tags: ['Python', 'Ollama', 'LLM', 'YAML', 'Agents', 'FastAPI'],
    featured: true,
    image: '/ai-gedreven-softwareontwikkeling.png',
    caseStudy: {
      problem:
        'Klanten hadden nood aan repetitieve AI-taken (SEO-copy, productbeschrijvingen, klantvragen) maar wilden geen data naar externe APIs sturen en konden geen dure API-kosten dragen.',
      solution:
        'Modulair multi-agent framework gebouwd in Python: elke agent heeft een YAML-configuratiebestand met taakomschrijving, modelkeuze en toolchain. Een control layer coördineert de agents, herprobeert bij fouten en logt elk resultaat. Volledig lokaal via Ollama.',
      role: 'Architect en lead engineer: framework-ontwerp, agent implementatie, promptengineering en evaluatie.',
      outcomes: [
        'SEO-copy generatie 10× sneller dan manueel, met consistente toon',
        'Productbeschrijvingen geautomatiseerd voor een catalogus van 500+ items',
        'Volledig lokaal: 0 API-kosten, geen datadelingen met externe partijen',
        'YAML-config maakt agents aanpasbaar door niet-technische teamleden',
      ],
      techDetails: [
        { name: 'Python', description: 'Centrale orchestratielaag en agent logic.' },
        { name: 'Ollama', description: 'Lokale LLM-runtime — ondersteunt LLaMA, Mistral en andere modellen.' },
        { name: 'YAML config', description: 'Declaratieve agentdefinitie: taak, model, tools, outputformaat.' },
        { name: 'FastAPI', description: 'REST API voor externe triggers en statusraadpleging.' },
      ],
    },
  },
  {
    id: 'iot-data-pipeline',
    title: 'IoT Data Pipeline',
    description:
      'Digital twin testing met 5 controllers die realtime sensordata sturen via MQTT. InfluxDB time-series opslag, Grafana dashboards en embedded device integratie voor industriële monitoring.',
    tags: ['IoT', 'Embedded C', 'MQTT', 'Python', 'InfluxDB', 'Grafana'],
    featured: true,
    videoId: 'q9-bJxQ9O5U',
    caseStudy: {
      problem:
        'Tijdens mijn bachelorproject was er nood aan een end-to-end digital twin setup: fysieke controllers die realtime data sturen, verwerkt en gevisualiseerd worden zonder commerciële SCADA-licenties.',
      solution:
        'Five embedded controllers sturen sensordata via MQTT naar een Python subscriber. De data wordt opgeslagen in InfluxDB (time-series) en gevisualiseerd in Grafana dashboards. Een Python bridge verrijkt en filtert de data vóór opslag.',
      role: 'Solo engineer: embedded firmware, MQTT-broker configuratie, Python pipeline en Grafana dashboards.',
      outcomes: [
        'Realtime monitoring van 5 controllers met sub-seconde latentie',
        'Grafana dashboards met historische trendanalyse en alerting',
        'Open-source stack: geen licentiekosten ten opzichte van commerciële SCADA-alternatieven',
        'Herbruikbare pipeline-architectuur voor industriële IoT-projecten',
      ],
      techDetails: [
        { name: 'MQTT', description: 'Lichtgewicht publish/subscribe protocol voor IoT-devices.' },
        { name: 'Embedded C', description: 'Firmware op microcontrollers voor sensor readout en MQTT publishing.' },
        { name: 'Python', description: 'MQTT subscriber, data enrichment en InfluxDB write pipeline.' },
        { name: 'InfluxDB', description: 'Time-series database geoptimaliseerd voor sensordata.' },
        { name: 'Grafana', description: 'Visualisatie- en alertingplatform gekoppeld aan InfluxDB.' },
      ],
    },
  },
  {
    id: 'portfolio-website',
    title: 'This Portfolio',
    description: 'Modern developer portfolio built with Next.js 16, TypeScript, and Tailwind CSS. Features dark/light mode, 74 unit tests, Playwright E2E, Storybook component library, and a full CI/CD pipeline.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Jest', 'Playwright', 'Storybook'],
    featured: true,
    github: 'https://github.com/koenvorsters/portfolio',
    link: 'https://koenvorsters.dev',
    image: '/portfolio-project-showcase.png',
    githubRepo: 'portfolio',
    caseStudy: {
      problem:
        'Een portfolio moet vertrouwen uitstralen én de werkwijze tonen. Generieke templates zijn herkenbaar en tonen geen echte engineering kwaliteit.',
      solution:
        'Portfolio volledig zelfgebouwd met Next.js App Router, TypeScript strict mode en Tailwind CSS. Volledig AI-geassisteerd via een vloot van 10 gespecialiseerde agents. Inclusief i18n (nl/en), dark/light mode, blog met MDX, admin dashboard en een complete CI/CD pipeline.',
      role: 'Architect, engineer en AI orchestrator: alle technische beslissingen, component design en agent fleet beheer.',
      outcomes: [
        '74 unit tests + Playwright E2E suite met volledige coverage',
        'Lighthouse score ≥ 95 op alle categorieën',
        'Volledig i18n: NL en EN, server-side locale detectie',
        'AI-gedreven ontwikkeling: 10-agent fleet voor alle disciplines',
      ],
      techDetails: [
        { name: 'Next.js 15 + App Router', description: 'Server Components, SSG, layout nesting en metadata API.' },
        { name: 'TypeScript strict', description: 'Volledige type safety — geen any, explicit return types.' },
        { name: 'Tailwind CSS', description: 'Utility-first styling met design tokens voor consistentie.' },
        { name: 'Framer Motion', description: 'GPU-composited animaties met prefers-reduced-motion support.' },
        { name: 'Jest + RTL + Playwright', description: 'Unit, integratie en E2E testing op alle lagen.' },
        { name: 'Resend + Redis', description: 'Contact API met rate limiting, honeypot en berichtopslag.' },
      ],
    },
  },
];

const localizedProjects: Record<Locale, Record<string, Pick<Project, 'title' | 'description' | 'caseStudy'>>> = {
  en: {
    'smarthome-knx': {
      title: 'Smarthome KNX Automation',
      description:
        'DIY KNX module integrating with OpenHab 2.0, Siri, and Google Home for full smarthome automation. Custom hardware module designed and programmed, linked to voice assistants and an open-source home automation platform.',
      caseStudy: {
        problem:
          'Commercial KNX software costs thousands of euros and offers no open integration with modern voice assistants. The goal was a fully automated smarthome without vendor lock-in.',
        solution:
          'Custom KNX module built with Embedded C, linked to OpenHab 2.0 as the central hub. Siri Shortcuts and Google Home routines were triggered via the OpenHab REST API. All logic runs locally — no cloud dependency.',
        role: 'Solo hardware and software engineer: PCB design, firmware, integration and automation logic.',
        outcomes: [
          'Full smarthome automation without commercial license costs',
          'Voice control via Siri and Google Home from a single central hub',
          'Local processing: no cloud dependency, faster response times',
          'Demo published on YouTube with over 1,000 views',
        ],
        techDetails: [
          { name: 'KNX Protocol', description: 'Industrial bus protocol for building automation — reliable and standards-based.' },
          { name: 'OpenHab 2.0', description: 'Open-source home automation platform as central rule engine.' },
          { name: 'Embedded C', description: 'Firmware for the custom-designed KNX module on microcontroller.' },
          { name: 'Siri Shortcuts & Google Home', description: 'Voice assistant integration via REST triggers.' },
        ],
      },
    },
    'vorstersnv-platform': {
      title: 'VorstersNV Platform',
      description:
        'Full-stack web platform with FastAPI backend, Next.js frontend, PostgreSQL database, Keycloak auth, analytics dashboard, and AI-agent integration via Ollama. Deployed with Docker Compose.',
      caseStudy: {
        problem:
          'As a freelance consultant I needed an internal platform: quotes, client management, BI and an AI assistant layer — all self-managed, without relying on SaaS tools.',
        solution:
          'Fully self-built platform on Docker Compose: FastAPI backend with structured API routes, Next.js frontend with server-side rendering, PostgreSQL for persistence, Keycloak for enterprise-grade auth and Ollama for local LLM integration.',
        role: 'Sole architect and full-stack engineer: design, implementation, deployment and maintenance.',
        outcomes: [
          'Operational internal business platform with quote and client management',
          'AI agent available as internal assistant via Ollama + LLaMA',
          'BI dashboard with real-time KPIs on projects and revenue',
          'Fully self-hosted: no SaaS costs, complete data control',
        ],
        techDetails: [
          { name: 'FastAPI', description: 'Python backend with async I/O and automatic OpenAPI documentation.' },
          { name: 'Next.js + TypeScript', description: 'Server-side rendering, App Router, strict typing.' },
          { name: 'PostgreSQL', description: 'Relational database for clients, quotes and transactions.' },
          { name: 'Keycloak', description: 'Enterprise identity provider with OAuth2/OIDC and RBAC.' },
          { name: 'Ollama + LLaMA', description: 'Local LLM inference without cloud costs or data exposure.' },
          { name: 'Docker Compose', description: 'Multi-service orchestration for reproducible deployments.' },
        ],
      },
    },
    'ai-agent-orchestrator': {
      title: 'AI Agent Orchestrator',
      description:
        'Modular multi-agent system for customer service automation, SEO optimisation, and automated product descriptions using local LLMs. YAML-driven agent configuration with a control layer.',
      caseStudy: {
        problem:
          'Clients needed repetitive AI tasks (SEO copy, product descriptions, customer queries) but didn\'t want to send data to external APIs and couldn\'t afford high API costs.',
        solution:
          'Modular multi-agent framework built in Python: each agent has a YAML config file with task description, model choice and toolchain. A control layer coordinates agents, retries on failure and logs every result. Fully local via Ollama.',
        role: 'Architect and lead engineer: framework design, agent implementation, prompt engineering and evaluation.',
        outcomes: [
          'SEO copy generation 10× faster than manual, with consistent tone',
          'Product descriptions automated for a catalogue of 500+ items',
          'Fully local: zero API costs, no data shared with external parties',
          'YAML config makes agents adjustable by non-technical team members',
        ],
        techDetails: [
          { name: 'Python', description: 'Central orchestration layer and agent logic.' },
          { name: 'Ollama', description: 'Local LLM runtime — supports LLaMA, Mistral and other models.' },
          { name: 'YAML config', description: 'Declarative agent definition: task, model, tools, output format.' },
          { name: 'FastAPI', description: 'REST API for external triggers and status queries.' },
        ],
      },
    },
    'iot-data-pipeline': {
      title: 'IoT Data Pipeline',
      description:
        'Digital twin testing with 5 controllers sending real-time sensor data via MQTT. InfluxDB time-series storage, Grafana dashboards, and embedded device integration for industrial monitoring.',
      caseStudy: {
        problem:
          'During my bachelor project there was a need for an end-to-end digital twin setup: physical controllers sending real-time data, processed and visualised without commercial SCADA licences.',
        solution:
          'Five embedded controllers send sensor data via MQTT to a Python subscriber. Data is stored in InfluxDB (time-series) and visualised in Grafana dashboards. A Python bridge enriches and filters data before storage.',
        role: 'Solo engineer: embedded firmware, MQTT broker configuration, Python pipeline and Grafana dashboards.',
        outcomes: [
          'Real-time monitoring of 5 controllers with sub-second latency',
          'Grafana dashboards with historical trend analysis and alerting',
          'Open-source stack: no licence costs compared to commercial SCADA alternatives',
          'Reusable pipeline architecture for industrial IoT projects',
        ],
        techDetails: [
          { name: 'MQTT', description: 'Lightweight publish/subscribe protocol for IoT devices.' },
          { name: 'Embedded C', description: 'Firmware on microcontrollers for sensor readout and MQTT publishing.' },
          { name: 'Python', description: 'MQTT subscriber, data enrichment and InfluxDB write pipeline.' },
          { name: 'InfluxDB', description: 'Time-series database optimised for sensor data.' },
          { name: 'Grafana', description: 'Visualisation and alerting platform connected to InfluxDB.' },
        ],
      },
    },
    'portfolio-website': {
      title: 'This Portfolio',
      description:
        'Modern developer portfolio built with Next.js 16, TypeScript, and Tailwind CSS. Includes dark/light mode, unit tests, Playwright E2E, a Storybook library, and CI/CD automation.',
      caseStudy: {
        problem:
          'A portfolio must convey trust and demonstrate real engineering quality. Generic templates are recognisable and don\'t show genuine craft.',
        solution:
          'Portfolio fully self-built with Next.js App Router, TypeScript strict mode and Tailwind CSS. Fully AI-assisted via a fleet of 10 specialised agents. Includes i18n (nl/en), dark/light mode, MDX blog, admin dashboard and a complete CI/CD pipeline.',
        role: 'Architect, engineer and AI orchestrator: all technical decisions, component design and agent fleet management.',
        outcomes: [
          '74 unit tests + Playwright E2E suite with full coverage',
          'Lighthouse score ≥ 95 across all categories',
          'Full i18n: NL and EN, server-side locale detection',
          'AI-driven development: 10-agent fleet across all disciplines',
        ],
        techDetails: [
          { name: 'Next.js 15 + App Router', description: 'Server Components, SSG, layout nesting and metadata API.' },
          { name: 'TypeScript strict', description: 'Full type safety — no any, explicit return types.' },
          { name: 'Tailwind CSS', description: 'Utility-first styling with design tokens for consistency.' },
          { name: 'Framer Motion', description: 'GPU-composited animations with prefers-reduced-motion support.' },
          { name: 'Jest + RTL + Playwright', description: 'Unit, integration and E2E testing at every layer.' },
          { name: 'Resend + Redis', description: 'Contact API with rate limiting, honeypot and message storage.' },
        ],
      },
    },
  },
  nl: {
    'smarthome-knx': {
      title: 'Smarthome KNX Automatisatie',
      description:
        'DIY KNX-module die integreert met OpenHab 2.0, Siri en Google Home voor volledige smarthome automatisatie. Eigen hardware-module ontworpen en geprogrammeerd, gekoppeld aan voice assistants en een open-source home automation platform.',
    },
    'vorstersnv-platform': {
      title: 'VorstersNV Platform',
      description:
        'Full-stack webplatform met FastAPI-backend, Next.js-frontend, PostgreSQL-database, Keycloak-auth, analyticsdashboard en AI-agentintegratie via Ollama. Gedeployed met Docker Compose.',
    },
    'ai-agent-orchestrator': {
      title: 'AI Agent Orchestrator',
      description:
        'Modulair multi-agentsysteem voor customer service automation, SEO-optimalisatie en automatische productbeschrijvingen met lokale LLM\'s. YAML-gedreven agentconfiguratie met een control layer.',
    },
    'iot-data-pipeline': {
      title: 'IoT Data Pipeline',
      description:
        'Digital twin testing met 5 controllers die realtime sensordata sturen via MQTT. InfluxDB time-series opslag, Grafana dashboards en embedded device integratie voor industriële monitoring.',
    },
    'portfolio-website': {
      title: 'Deze portfolio',
      description:
        'Moderne developer portfolio gebouwd met Next.js 16, TypeScript en Tailwind CSS. Inclusief dark/light mode, unittests, Playwright E2E, een Storybook-componentbibliotheek en CI/CD-automatisatie.',
    },
  },
};

export function getLocalizedProjects(locale: Locale): Project[] {
  return projects.map((project) => ({
    ...project,
    ...localizedProjects[locale][project.id],
  }));
}

export function getLocalizedProject(id: string, locale: Locale): Project | undefined {
  const project = projects.find((p) => p.id === id);
  if (!project) return undefined;
  return {
    ...project,
    ...localizedProjects[locale][id],
  };
}

