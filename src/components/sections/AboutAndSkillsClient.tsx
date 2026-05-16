'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Code2, Server, Bot, Wrench } from 'lucide-react';
import { skills, Skill } from '@/content/skills';
import { getAboutStats, getTimeline } from '@/content/experience';
import { useLocale } from '@/components/common/LocaleProvider';

export const AboutAndSkillsClient = () => {
  const { locale, copy } = useLocale();
  const timeline = getTimeline(locale);
  const aboutStats = getAboutStats(locale, copy.about.statLabels);
  
  const categoryIcons = {
    frontend: Code2,
    backend: Server,
    'ai-iot': Bot,
    tools: Wrench,
  };
  
  const categories = [
    { id: 'frontend', title: copy.about.categoryTitles.frontend },
    { id: 'backend', title: copy.about.categoryTitles.backend },
    { id: 'ai-iot', title: copy.about.categoryTitles['ai-iot'] },
    { id: 'tools', title: copy.about.categoryTitles.tools },
  ];

  return (
    <>
      {/* About Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2xl items-center mb-3xl">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-heading-1 md:text-display-sm font-bold text-text-primary-light dark:text-text-primary-dark mb-md">
            {copy.about.title}
          </h2>
          <div className="space-y-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
            {copy.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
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
          <div className="overflow-hidden rounded-3xl border border-accent-light/20 dark:border-accent-dark/20 bg-gradient-to-br from-accent-light/10 dark:from-accent-dark/10 to-blue-600/5 shadow-xl">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/about-koen-workspace.png"
                alt="Koen Vorsters workspace en ontwerpomgeving"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-light/75 dark:from-secondary-dark/75 via-secondary-light/15 dark:via-secondary-dark/15 to-transparent" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-md sm:p-lg">
              <div className="grid grid-cols-2 gap-sm rounded-2xl border border-white/20 dark:border-white/10 bg-secondary-light/80 dark:bg-secondary-dark/80 p-md backdrop-blur-sm">
                {aboutStats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="mb-xs text-heading-1 font-bold text-accent-light dark:text-accent-dark">{stat.value}</div>
                    <div className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent-light/10 dark:bg-accent-dark/10 rounded-full blur-2xl" />
        </motion.div>
      </div>

      {/* Experience Timeline */}
      <div className="mb-3xl">
        <div className="text-center mb-xl">
          <h2 className="text-heading-1 font-bold text-text-primary-light dark:text-text-primary-dark mb-sm">{copy.about.experienceTitle}</h2>
          <div className="h-1 w-20 bg-accent-light dark:bg-accent-dark mx-auto rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto space-y-0">
          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative flex gap-md pb-lg last:pb-0"
            >
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-accent-light dark:bg-accent-dark mt-1.5 shrink-0 ring-4 ring-accent-light/20 dark:ring-accent-dark/20" />
                {idx < timeline.length - 1 && <div className="w-px flex-1 bg-accent-light/30 dark:bg-accent-dark/30 mt-2" />}
              </div>
              <div className="pb-xs">
                <span className="text-small font-semibold text-accent-light dark:text-accent-dark tracking-wider uppercase">{item.period}</span>
                <h3 className="text-heading-4 font-bold text-text-primary-light dark:text-text-primary-dark mt-1">{item.role}</h3>
                <p className="text-body-sm font-medium text-text-secondary-light/80 dark:text-text-secondary-dark/80 mb-xs">{item.company}</p>
                <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div>
        <div className="text-center mb-xl">
          <h2 className="text-heading-1 font-bold text-text-primary-light dark:text-text-primary-dark mb-sm">{copy.about.skillsTitle}</h2>
          <div className="h-1 w-20 bg-accent-light dark:bg-accent-dark mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          {categories.map((cat, idx) => {
            const IconComponent = categoryIcons[cat.id as keyof typeof categoryIcons];
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-md bg-secondary-light/50 dark:bg-secondary-dark/50 border border-border-light dark:border-border-dark rounded-2xl hover:border-accent-light/30 dark:hover:border-accent-dark/30 hover:bg-secondary-light/75 dark:hover:bg-secondary-dark/75 transition-all"
              >
                <div className="flex items-center gap-sm mb-md pb-xs border-b border-border-light dark:border-border-dark">
                  <div className="p-xs rounded-lg bg-accent-light/10 dark:bg-accent-dark/10 text-accent-light dark:text-accent-dark">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-heading-4 font-bold text-text-primary-light dark:text-text-primary-dark">
                    {cat.title}
                  </h3>
                </div>
                <div className="space-y-sm">
                  {skills
                    .filter((s: Skill) => s.category === cat.id)
                    .map((skill: Skill) => (
                      <div key={skill.name} className="flex items-center group">
                        <div className="p-xs rounded-lg bg-accent-light/5 dark:bg-accent-dark/5 text-accent-light dark:text-accent-dark mr-sm group-hover:scale-110 transition-transform">
                          <skill.icon className="w-4 h-4" />
                        </div>
                        <span className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark group-hover:text-text-primary-light dark:group-hover:text-text-primary-dark transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
};
