'use client';

import { motion } from 'framer-motion';
import { skills, Skill } from '@/content/skills';
import { timeline, aboutStats } from '@/content/experience';

export const AboutAndSkillsClient = () => {
  const categories = [
    { id: 'frontend', title: 'Frontend' },
    { id: 'backend', title: 'Backend' },
    { id: 'ai-iot', title: 'AI & IoT' },
    { id: 'tools', title: 'Tools & DevOps' },
  ];

  return (
    <>
      {/* About Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6">
            About Me
          </h2>
          <div className="space-y-4 text-text-muted leading-relaxed">
            <p>
              I am a passionate Product Engineer with a deep interest in the intersection of hardware and software. 
              With a background in Electronic-ICT, I specialize in building full-stack applications that integrate 
              seamlessly with AI models and IoT devices.
            </p>
            <p>
              My approach is focused on creating practical, high-performance solutions for complex problems. 
              Whether it&apos;s orchestrating local LLMs for business process automation or building real-time 
              data pipelines for sensor networks, I strive for technical excellence and professional delivery.
            </p>
            <p>
              Currently, I am focused on exploring the latest advancements in AI agents and sustainable 
              tech architectures while providing consulting services to innovative businesses.
            </p>
          </div>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-blue-600/10 border border-accent/20 flex items-center justify-center overflow-hidden">
             <div className="grid grid-cols-2 gap-8 p-12 w-full">
                {aboutStats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">{stat.value}</div>
                    <div className="text-sm text-text-muted">{stat.label}</div>
                  </div>
                ))}
             </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
        </motion.div>
      </div>

      {/* Experience Timeline */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-main mb-4">Experience</h2>
          <div className="h-1 w-20 bg-accent mx-auto rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto space-y-0">
          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative flex gap-6 pb-10 last:pb-0"
            >
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-accent mt-1.5 shrink-0 ring-4 ring-accent/20" />
                {idx < timeline.length - 1 && <div className="w-px flex-1 bg-accent/20 mt-2" />}
              </div>
              <div className="pb-2">
                <span className="text-xs font-semibold text-accent tracking-wider uppercase">{item.period}</span>
                <h3 className="text-lg font-bold text-text-main mt-1">{item.role}</h3>
                <p className="text-sm font-medium text-text-muted/80 mb-2">{item.company}</p>
                <p className="text-sm text-text-muted leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-main mb-4">Technical Expertise</h2>
          <div className="h-1 w-20 bg-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 bg-secondary/50 border border-text-muted/10 rounded-2xl"
            >
              <h3 className="text-lg font-bold text-text-main mb-6 pb-2 border-b border-text-muted/10">
                {cat.title}
              </h3>
              <div className="space-y-4">
                {skills
                  .filter((s: Skill) => s.category === cat.id)
                  .map((skill: Skill) => (
                    <div key={skill.name} className="flex items-center group">
                      <div className="p-2 rounded-lg bg-accent/5 text-accent mr-3 group-hover:scale-110 transition-transform">
                        <skill.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-text-muted group-hover:text-text-main transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};
