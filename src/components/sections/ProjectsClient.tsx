'use client';

import { motion } from 'framer-motion';

export const ProjectsClient = () => {
  return (
    <div className="text-center mb-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-text-main mb-4"
      >
        Featured Projects
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, width: 0 }}
        whileInView={{ opacity: 1, width: '80px' }}
        viewport={{ once: true }}
        className="h-1 bg-accent mx-auto rounded-full"
      />
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-text-muted mt-6 max-w-2xl mx-auto"
      >
        A selection of my recent work, including AI platforms, IoT solutions, and full-stack applications.
      </motion.p>
    </div>
  );
};
