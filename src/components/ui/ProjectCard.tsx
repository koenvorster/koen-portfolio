'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Star, PlayCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Project } from '@/content/projects';
import { GithubIcon } from '@/components/icons/BrandIcons';
import Image from 'next/image';
import { BLUR_PLACEHOLDERS } from '@/lib/blur-placeholders';

interface ProjectCardProps {
  project: Project;
  index: number;
  stars?: number;
}

export const ProjectCard = ({ project, index, stars }: ProjectCardProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-secondary-light dark:bg-secondary-dark border border-border-light dark:border-border-dark rounded-2xl p-0 hover:border-accent-light/50 dark:hover:border-accent-dark/50 transition-all shadow-md hover:shadow-xl overflow-hidden"
    >
      {/* Project Image */}
      {project.image && (
        <div className="relative h-48 w-full overflow-hidden border-b border-border-light dark:border-border-dark">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            placeholder="blur"
            blurDataURL={BLUR_PLACEHOLDERS.projectShowcase}
          />
          <div className="absolute inset-0 bg-accent-light/10 dark:bg-accent-dark/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      )}

      <div className="relative z-10 p-md sm:p-lg">
        <div className="flex justify-between items-start mb-md gap-md">
          <h3 className="text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark group-hover:text-accent-light dark:group-hover:text-accent-dark transition-colors">
            <Link
              href={`/projects/${project.id}`}
              className="focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark rounded"
            >
              {project.title}
            </Link>
          </h3>
          <div className="flex gap-sm flex-shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-md rounded-lg text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-text-primary-light/5 dark:hover:bg-text-primary-dark/5 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark"
                title="View GitHub"
                aria-label={`GitHub repository for ${project.title}`}
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-md rounded-lg text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-text-primary-light/5 dark:hover:bg-text-primary-dark/5 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:ring-offset-2 dark:focus:ring-offset-secondary-dark"
                title="Live Demo"
                aria-label={`Visit ${project.title}`}
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark mb-lg line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        {project.videoId && (
          <a
            href={`https://www.youtube.com/watch?v=${project.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-sm mb-lg rounded-full border border-accent-light/30 dark:border-accent-dark/30 bg-accent-light/10 dark:bg-accent-dark/10 px-md py-sm text-small font-medium text-accent-light dark:text-accent-dark hover:bg-accent-light/20 dark:hover:bg-accent-dark/20 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark"
            aria-label={`Watch demo video for ${project.title}`}
          >
            <PlayCircle className="w-4 h-4" />
            Bekijk demo
          </a>
        )}

        <div className="flex flex-wrap gap-sm">
          {project.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-md py-sm rounded-full bg-accent-light/10 dark:bg-accent-dark/10 border border-accent-light/20 dark:border-accent-dark/20 text-accent-light dark:text-accent-dark text-small font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {stars !== undefined && (
          <div className="mt-md pt-md border-t border-border-light dark:border-border-dark">
            <span className="flex items-center gap-sm text-caption text-text-muted-light dark:text-text-muted-dark">
              <Star className="w-3 h-3" />
              {stars}
            </span>
          </div>
        )}

        {project.caseStudy && (
          <div className="mt-md pt-md border-t border-border-light dark:border-border-dark">
            <Link
              href={`/projects/${project.id}`}
              className="inline-flex items-center gap-sm text-small font-semibold text-accent-light dark:text-accent-dark hover:gap-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark rounded"
            >
              Bekijk case study <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
};
