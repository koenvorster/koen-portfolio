'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLocale } from '@/components/common/LocaleProvider';
import { Project } from '@/content/projects';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { cn } from '@/lib/cn';

interface ProjectsWithStars extends Project {
  stars?: number;
}

interface ProjectsClientProps {
  title: string;
  description: string;
  allProjects: ProjectsWithStars[];
  allTags: string[];
}

export const ProjectsClient = ({ title, description, allProjects, allTags }: ProjectsClientProps) => {
  const { copy } = useLocale();
  const prefersReducedMotion = useReducedMotion();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredProjects = activeTag
    ? allProjects.filter((project) => project.tags.includes(activeTag))
    : allProjects;

  return (
    <>
      <div className="text-center mb-3xl">
        <motion.h2
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-heading-1 md:text-display-sm font-bold text-text-primary-light dark:text-text-primary-dark mb-sm"
        >
          {title}
        </motion.h2>
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, width: 0 }}
          whileInView={{ opacity: 1, width: '80px' }}
          viewport={{ once: true }}
          className="h-1 bg-accent mx-auto rounded-full"
        />
        <motion.p
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-body-lg text-text-secondary-light dark:text-text-secondary-dark mt-lg max-w-2xl mx-auto"
        >
          {description}
        </motion.p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-sm mb-3xl">
        <button
          onClick={() => setActiveTag(null)}
          className={cn(
            "px-md py-sm rounded-full text-small font-medium border transition-all duration-200",
            activeTag === null
              ? "bg-accent text-white border-accent shadow-md"
              : "bg-transparent border-border-light dark:border-border-dark text-text-muted hover:border-accent hover:text-accent"
          )}
        >
          {copy.projects.allLabel}
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={cn(
              "px-md py-sm rounded-full text-small font-medium border transition-all duration-200",
              activeTag === tag
                ? "bg-accent text-white border-accent shadow-md"
                : "bg-transparent border-border-light dark:border-border-dark text-text-muted hover:border-accent hover:text-accent"
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? {} : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard
                project={project}
                index={index}
                stars={project.stars}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredProjects.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-text-muted py-12"
        >
          Geen projecten gevonden voor deze tag.
        </motion.p>
      )}
    </>
  );
};
