'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
}

interface TestimonialsClientProps {
  items: TestimonialItem[];
}

export function TestimonialsClient({ items }: TestimonialsClientProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <motion.blockquote
          key={item.id}
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="flex flex-col gap-md rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-lg shadow-sm hover:border-accent-light/30 dark:hover:border-accent-dark/30 hover:shadow-md transition-all"
        >
          <Quote
            className="w-6 h-6 text-accent-light dark:text-accent-dark opacity-60 shrink-0"
            aria-hidden="true"
          />
          <p className="flex-1 text-body-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
            {item.quote}
          </p>
          <div className="pt-sm border-t border-border-light dark:border-border-dark">
            <p className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
              {item.name}
            </p>
            <p className="text-small text-text-secondary-light dark:text-text-secondary-dark">
              {item.role} · {item.company}
            </p>
          </div>
        </motion.blockquote>
      ))}
    </div>
  );
}
