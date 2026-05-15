'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { Project } from '@/content/projects';
import { GithubIcon } from '@/components/icons/BrandIcons';
import Image from 'next/image';

interface ProjectCardProps {
  project: Project;
  index: number;
  stars?: number;
}

export const ProjectCard = ({ project, index, stars }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-secondary border border-text-muted/10 rounded-2xl p-0 hover:border-accent/30 transition-all shadow-sm hover:shadow-xl hover:shadow-accent/5 overflow-hidden"
    >
      {/* Project Image */}
      {project.image && (
        <div className="relative h-48 w-full overflow-hidden border-b border-text-muted/10">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      )}

      <div className="relative z-10 p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-text-main group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <div className="flex space-x-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-text-muted hover:text-text-main hover:bg-text-main/5 transition-all"
                title="View GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-text-muted hover:text-text-main hover:bg-text-main/5 transition-all"
                title="Live Demo"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        <p className="text-text-muted text-sm mb-6 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-accent/5 border border-accent/10 text-accent text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {stars !== undefined && (
          <div className="mt-4 pt-4 border-t border-text-muted/10">
            <span className="flex items-center gap-1 text-xs text-text-muted">
              <Star className="w-3 h-3" />
              {stars}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
