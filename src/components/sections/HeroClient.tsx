'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export const HeroClient = () => {
  return (
    <div className="relative z-10 text-center max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-8 w-28 h-28 rounded-2xl overflow-hidden shadow-2xl shadow-accent/20 ring-2 ring-accent/30"
      >
        <Image
          src="/profile.png"
          alt="Koen Vorsters"
          width={112}
          height={112}
          className="w-full h-full object-cover object-top"
          priority
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-8">
          <MapPin className="w-4 h-4 mr-2" /> Available for new projects
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
      >
        Hi, I am{' '}
        <span className="bg-gradient-to-r from-accent via-blue-500 to-indigo-600 bg-clip-text text-transparent">
          Koen Vorsters
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-xl sm:text-2xl font-semibold text-text-main/90 mb-6"
      >
        Developer · Engineer · Innovator
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-lg text-text-muted mb-10 max-w-2xl mx-auto leading-relaxed"
      >
        Product Engineer passionate about AI, IoT, and full-stack development. 
        Building high-quality digital solutions that drive growth and innovation.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Link
          href="/#projects"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-text-main text-secondary font-bold hover:scale-105 transition-all shadow-xl shadow-text-main/10"
        >
          View Projects <ChevronRight className="w-5 h-5 ml-2" />
        </Link>
        <Link
          href="/#contact"
          className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-secondary border border-text-muted/20 text-text-main font-bold hover:bg-text-main/5 transition-all"
        >
          Get in touch <Mail className="w-5 h-5 ml-2" />
        </Link>
      </motion.div>
    </div>
  );
};
