export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: number; // minutes
  tags: string[];
  featured: boolean;
  sections: BlogSection[];
}

export interface BlogSection {
  type: 'paragraph' | 'heading' | 'code' | 'list' | 'quote';
  content: string;
  language?: string; // for code blocks
  items?: string[];  // for lists
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'building-ai-agents-with-ollama',
    title: 'Building Local AI Agents with Ollama and Python',
    excerpt:
      'How to orchestrate multiple LLM-powered agents locally — no cloud costs, full privacy, and surprising capability.',
    date: '2026-05-10',
    readingTime: 6,
    tags: ['AI', 'Python', 'Ollama', 'LLM', 'Agents'],
    featured: true,
    sections: [
      {
        type: 'paragraph',
        content:
          'Running large language models locally used to require expensive hardware and deep ML expertise. Ollama changed that. With a single command you can pull Llama 3, Mistral, or Phi-4 and start making API calls — no GPU required for smaller models, no cloud subscription, and your data never leaves your machine.',
      },
      {
        type: 'heading',
        content: 'Why local LLMs for agents?',
      },
      {
        type: 'paragraph',
        content:
          'Cloud LLM APIs are powerful but come with three friction points for production agent systems: cost at scale, latency on each round-trip, and privacy concerns when processing business data. A local setup eliminates all three. For tasks like document summarisation, intent classification, or code generation in a CI pipeline, a well-quantised 7B model running on a developer laptop is more than sufficient.',
      },
      {
        type: 'heading',
        content: 'The architecture',
      },
      {
        type: 'paragraph',
        content:
          'The system I built for a client uses three specialised agents — a Router, a Worker, and a Reviewer — each backed by the same Ollama instance but prompted differently. The Router classifies incoming tasks and dispatches them. Workers handle domain-specific execution. The Reviewer validates output quality before returning a result.',
      },
      {
        type: 'code',
        language: 'python',
        content: `import httpx

OLLAMA_URL = "http://localhost:11434/api/generate"

async def call_agent(model: str, system: str, prompt: str) -> str:
    async with httpx.AsyncClient(timeout=60) as client:
        response = await client.post(OLLAMA_URL, json={
            "model": model,
            "system": system,
            "prompt": prompt,
            "stream": False,
        })
    return response.json()["response"]`,
      },
      {
        type: 'heading',
        content: 'YAML-driven configuration',
      },
      {
        type: 'paragraph',
        content:
          'Rather than hardcoding prompts and routing logic, I define agents in YAML. This makes it trivial to swap models, adjust system prompts, or add new agent types without touching Python code — a pattern I now use in every agent project.',
      },
      {
        type: 'code',
        language: 'yaml',
        content: `agents:
  router:
    model: phi4-mini
    system: "Classify the task into: summarise | generate | review"
  worker:
    model: llama3.2
    system: "You are a senior software engineer. Be concise and precise."
  reviewer:
    model: mistral
    system: "Review the output for correctness and completeness."`,
      },
      {
        type: 'heading',
        content: 'Key takeaways',
      },
      {
        type: 'list',
        content: '',
        items: [
          'Ollama\'s REST API is dead simple — any HTTP client works',
          'Model selection matters more than prompt length for speed',
          'YAML config + Python data classes = maintainable agent systems',
          'Quantised models (Q4_K_M) give 80% of the quality at 25% of the memory',
        ],
      },
    ],
  },
  {
    slug: 'iot-realtime-pipeline-mqtt-influxdb',
    title: 'IoT Real-Time Data Pipelines: MQTT + InfluxDB + Grafana',
    excerpt:
      'A practical guide to building industrial-grade sensor data pipelines from embedded hardware to live dashboards.',
    date: '2026-04-22',
    readingTime: 7,
    tags: ['IoT', 'MQTT', 'InfluxDB', 'Python', 'Grafana', 'Embedded'],
    featured: true,
    sections: [
      {
        type: 'paragraph',
        content:
          'Industrial IoT projects live or die on data pipeline reliability. A temperature sensor that drops readings, a dashboard that lags 10 minutes behind, or an alert that fires twice — these issues erode trust in the entire system. This post walks through the stack I use for production IoT deployments.',
      },
      {
        type: 'heading',
        content: 'The stack',
      },
      {
        type: 'list',
        content: '',
        items: [
          'Embedded firmware (C / MicroPython) publishes sensor readings via MQTT',
          'Mosquitto broker receives and routes all messages',
          'Python bridge service subscribes, validates, and writes to InfluxDB',
          'InfluxDB stores time-series data with nanosecond precision',
          'Grafana visualises live metrics and triggers alerts',
        ],
      },
      {
        type: 'heading',
        content: 'MQTT topic design',
      },
      {
        type: 'paragraph',
        content:
          'Topic structure is critical. A flat namespace breaks as soon as you add a second device. I use a hierarchical pattern that encodes site, device type, device ID, and metric — making wildcard subscriptions and per-device dashboards trivial.',
      },
      {
        type: 'code',
        language: 'bash',
        content: `# Topic structure: {site}/{type}/{device_id}/{metric}
plant-a/temperature/sensor-01/celsius
plant-a/humidity/sensor-01/percent
plant-a/pressure/sensor-02/bar`,
      },
      {
        type: 'heading',
        content: 'Python bridge: subscribe → validate → persist',
      },
      {
        type: 'code',
        language: 'python',
        content: `import paho.mqtt.client as mqtt
from influxdb_client import InfluxDBClient, Point
from influxdb_client.client.write_api import SYNCHRONOUS

write_api = InfluxDBClient(url="http://localhost:8086", token=TOKEN, org=ORG)\\
    .write_api(write_options=SYNCHRONOUS)

def on_message(client, userdata, msg):
    site, sensor_type, device_id, metric = msg.topic.split("/")
    value = float(msg.payload.decode())
    point = (
        Point(sensor_type)
        .tag("site", site)
        .tag("device", device_id)
        .field(metric, value)
    )
    write_api.write(bucket=BUCKET, record=point)`,
      },
      {
        type: 'heading',
        content: 'What I learned the hard way',
      },
      {
        type: 'list',
        content: '',
        items: [
          'Always set MQTT QoS level 1 for sensor data — fire-and-forget loses readings',
          'Add a dead-letter queue for malformed payloads — don\'t silently discard',
          'InfluxDB retention policies are your friend — auto-expire raw data after 30 days',
          'Grafana alerts need deduplication; otherwise on-call gets spammed during reconnects',
        ],
      },
    ],
  },
  {
    slug: 'full-stack-architecture-decisions',
    title: 'Full-Stack Architecture: Making the Right Technology Choices',
    excerpt:
      'A decision framework for choosing databases, APIs, and deployment strategies — based on real project lessons.',
    date: '2026-04-05',
    readingTime: 5,
    tags: ['Architecture', 'TypeScript', 'PostgreSQL', 'Next.js', 'DevOps'],
    featured: false,
    sections: [
      {
        type: 'paragraph',
        content:
          'Every full-stack project starts with the same question: what tech do we use? The answer depends on constraints that most guides ignore — team size, existing infrastructure, expected traffic, and maintenance horizon. Here is the framework I apply before writing a single line of code.',
      },
      {
        type: 'heading',
        content: 'Start with the data model',
      },
      {
        type: 'paragraph',
        content:
          'The database choice shapes everything downstream. I default to PostgreSQL for anything with relational data, transactional requirements, or uncertain query patterns. NoSQL is the right call for document stores, event logs, or when schema flexibility is genuinely needed — not just because it seems faster to get started.',
      },
      {
        type: 'quote',
        content:
          '"Use the boring technology" is good advice, but boring for your team\'s skill set — not boring in the abstract.',
      },
      {
        type: 'heading',
        content: 'API layer: REST vs tRPC vs GraphQL',
      },
      {
        type: 'list',
        content: '',
        items: [
          'REST — best for public APIs, external integrations, or simple CRUD',
          'tRPC — best for TypeScript monorepos where client and server are co-owned',
          'GraphQL — best when clients have genuinely different data needs (mobile vs web)',
        ],
      },
      {
        type: 'paragraph',
        content:
          'For most portfolio-scale and SME projects I reach for Next.js API routes (REST) or tRPC. GraphQL adds operational overhead that only pays off at scale.',
      },
      {
        type: 'heading',
        content: 'Deployment: Vercel vs Docker vs bare metal',
      },
      {
        type: 'paragraph',
        content:
          'Vercel is unbeatable for Next.js front-ends and serverless APIs — zero config, edge network, preview deployments on every PR. For long-running services, WebSockets, or background workers, containerise with Docker and deploy to a VPS or managed Kubernetes. Bare metal is rarely justified unless you have unusual latency or data residency requirements.',
      },
      {
        type: 'heading',
        content: 'The checklist I use',
      },
      {
        type: 'list',
        content: '',
        items: [
          'What is the expected request volume in 12 months?',
          'Does the team own the infrastructure or is this handed to a client?',
          'Are there regulatory constraints on data location?',
          'What is the on-call story if something breaks at 2am?',
          'Can the architecture be explained in one diagram?',
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((p) => p.featured);
}
