import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

const POST_DATA: Record<string, { title: string; excerpt: string; tags: string[] }> = {
  'designing-agentic-workflows-for-smes': {
    title: 'Designing Agentic Workflows for SMEs',
    excerpt: 'A practical framework for turning AI ideas into production-ready workflows for customer service, QA, and decision support.',
    tags: ['AI', 'Agents', 'SME'],
  },
  'building-ai-agents-with-ollama': {
    title: 'Building Local AI Agents with Ollama and Python',
    excerpt: 'How to orchestrate multiple LLM-powered agents locally — no cloud costs, full privacy, and surprising capability.',
    tags: ['AI', 'Python', 'Ollama'],
  },
  'iot-realtime-pipeline-mqtt-influxdb': {
    title: 'IoT Real-Time Data Pipelines: MQTT + InfluxDB + Grafana',
    excerpt: 'A practical guide to building industrial-grade sensor data pipelines from embedded hardware to live dashboards.',
    tags: ['IoT', 'MQTT', 'InfluxDB'],
  },
  'full-stack-architecture-decisions': {
    title: 'Full-Stack Architecture: Making the Right Technology Choices',
    excerpt: 'A decision framework for choosing databases, APIs, and deployment strategies — based on real project lessons.',
    tags: ['Architecture', 'TypeScript', 'Next.js'],
  },
};

const PROJECT_DATA: Record<string, { title: string; description: string; tags: string[] }> = {
  'vorstersnv-platform': {
    title: 'VorstersNV Platform',
    description: 'Full-stack web platform with FastAPI, Next.js, PostgreSQL, Keycloak auth, and AI-agent integration.',
    tags: ['Python', 'Next.js', 'Docker'],
  },
  'ai-agent-orchestrator': {
    title: 'AI Agent Orchestrator',
    description: 'Modular multi-agent system for automation using local LLMs with YAML-driven agent configuration.',
    tags: ['AI', 'Python', 'Ollama'],
  },
  'iot-data-pipeline': {
    title: 'IoT Data Pipeline',
    description: 'Real-time sensor data processing with MQTT, InfluxDB, and interactive cloud dashboards.',
    tags: ['IoT', 'MQTT', 'InfluxDB'],
  },
  'portfolio-website': {
    title: 'This Portfolio',
    description: 'Modern developer portfolio built with Next.js 16, TypeScript, and Tailwind CSS.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
};

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const type = searchParams.get('type');
  const slug = searchParams.get('slug');
  const id = searchParams.get('id');

  let title = 'Koen Vorsters';
  let subtitle = 'Developer · Engineer · Innovator';
  let tag = 'Portfolio';

  if (type === 'post' && slug) {
    const post = POST_DATA[slug];
    if (post) {
      title = post.title;
      subtitle = post.excerpt;
      tag = post.tags[0] ?? 'Blog';
    } else {
      tag = 'Blog';
    }
  } else if (type === 'project' && id) {
    const project = PROJECT_DATA[id];
    if (project) {
      title = project.title;
      subtitle = project.description;
      tag = project.tags[0] ?? 'Project';
    } else {
      tag = 'Project';
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px',
          backgroundColor: '#0f172a',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Top accent line + tag */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '4px',
              backgroundColor: '#3B82F6',
              borderRadius: '2px',
            }}
          />
          <span
            style={{
              color: '#3B82F6',
              fontSize: '16px',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            {tag}
          </span>
        </div>

        {/* Main content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            flex: 1,
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontSize: title.length > 60 ? '42px' : '54px',
              fontWeight: 800,
              color: '#f8fafc',
              lineHeight: 1.15,
              maxWidth: '900px',
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: '22px',
              color: '#94a3b8',
              maxWidth: '800px',
              lineHeight: 1.5,
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Footer branding */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: '#3B82F6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ color: 'white', fontWeight: 800, fontSize: '20px' }}>K</span>
            </div>
            <span style={{ color: '#f8fafc', fontWeight: 700, fontSize: '18px' }}>
              Koen Vorsters
            </span>
          </div>
          <span style={{ color: '#64748b', fontSize: '16px' }}>koenvorsters.dev</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
