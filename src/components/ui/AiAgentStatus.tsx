'use client';

import { motion } from 'framer-motion';
import { Bot, Cpu, Layout, ShieldCheck, Zap } from 'lucide-react';
import { cn } from '@/lib/cn';

const agents = [
  { id: 'orchestrator', name: 'Manager', icon: Bot, status: 'online', color: 'text-blue-500' },
  { id: 'architect', name: 'Architect', icon: Cpu, status: 'online', color: 'text-purple-500' },
  { id: 'frontend', name: 'Frontend', icon: Layout, status: 'processing', color: 'text-pink-500' },
  { id: 'qa', name: 'QA & Perf', icon: ShieldCheck, status: 'online', color: 'text-green-500' },
  { id: 'test', name: 'Test Eng', icon: Zap, status: 'online', color: 'text-yellow-500' },
];

export const AiAgentStatus = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-md">
      {agents.map((agent, index) => (
        <motion.div
          key={agent.id}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="relative group p-md rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark hover:border-accent-light dark:hover:border-accent-dark transition-all shadow-sm"
        >
          <div className="flex flex-col items-center gap-sm">
            <div className={cn("p-sm rounded-xl bg-primary/5", agent.color)}>
              <agent.icon className="w-5 h-5" />
            </div>
            <span className="text-small font-bold text-text-primary-light dark:text-text-primary-dark">
              {agent.name}
            </span>
            <div className="flex items-center gap-xs">
              <span className={cn(
                "w-2 h-2 rounded-full",
                agent.status === 'online' ? "bg-status-success" : "bg-accent-light dark:bg-accent-dark animate-pulse"
              )} />
              <span className="text-[10px] uppercase tracking-wider text-text-muted-light dark:text-text-muted-dark">
                {agent.status}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
