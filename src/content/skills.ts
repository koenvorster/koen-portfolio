import { 
  Code2, Brain, Wifi, Terminal, Cpu, Database, Cloud, Server, 
  Layout, Layers, GitBranch, Boxes, Zap, Shield, Monitor, LucideIcon
} from 'lucide-react';

export interface Skill {
  name: string;
  icon: LucideIcon;
  category: 'frontend' | 'backend' | 'ai-iot' | 'tools';
}

export const skills: Skill[] = [
  // Frontend
  { name: 'React / Next.js', icon: Layout, category: 'frontend' },
  { name: 'TypeScript', icon: Code2, category: 'frontend' },
  { name: 'Tailwind CSS', icon: Layers, category: 'frontend' },
  { name: 'Framer Motion', icon: Zap, category: 'frontend' },
  // Backend
  { name: 'FastAPI / Python', icon: Terminal, category: 'backend' },
  { name: 'PostgreSQL', icon: Database, category: 'backend' },
  { name: 'Node.js', icon: Server, category: 'backend' },
  { name: 'REST / GraphQL', icon: Boxes, category: 'backend' },
  // AI & IoT
  { name: 'AI / LLM Integration', icon: Brain, category: 'ai-iot' },
  { name: 'IoT / Embedded', icon: Wifi, category: 'ai-iot' },
  { name: 'Ollama / Local LLMs', icon: Cpu, category: 'ai-iot' },
  { name: 'MQTT / Sensor Data', icon: Monitor, category: 'ai-iot' },
  // Tools & DevOps
  { name: 'Docker / DevOps', icon: Boxes, category: 'tools' },
  { name: 'Cloud (AWS/Azure)', icon: Cloud, category: 'tools' },
  { name: 'Git / GitHub', icon: GitBranch, category: 'tools' },
  { name: 'Security / Auth', icon: Shield, category: 'tools' },
];
