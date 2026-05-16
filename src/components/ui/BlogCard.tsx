'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { MdxPost } from '@/content/blog';
import { useLocale } from '@/components/common/LocaleProvider';
import { getLocalizedPath } from '@/lib/locale-routing';

interface BlogCardProps {
  post: MdxPost;
  index?: number;
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  const { locale, copy } = useLocale();
  const formattedDate = new Date(post.date).toLocaleDateString(locale === 'nl' ? 'nl-BE' : 'en-GB', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col bg-secondary border border-text-muted/10 rounded-2xl p-6 hover:border-accent/30 transition-all shadow-sm hover:shadow-xl hover:shadow-accent/5 overflow-hidden"
    >
      {/* Subtle glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/3 group-hover:to-blue-600/3 transition-all duration-500 rounded-2xl" />

      <div className="relative z-10 flex flex-col flex-1">
        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-accent/5 border border-accent/10 text-accent text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h2 className="mb-3 text-xl font-bold text-text-main group-hover:text-accent transition-colors leading-snug">
          <Link href={getLocalizedPath(`/blog/${post.slug}`, locale)} className="focus-visible:outline-none">
            {post.title}
            <span className="absolute inset-0" aria-hidden="true" />
          </Link>
        </h2>

        {/* Excerpt */}
        <p className="mb-6 flex-1 text-sm leading-relaxed text-text-muted line-clamp-3">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-text-muted border-t border-text-muted/10 pt-4">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readingTime} {copy.blog.minutesRead}
            </span>
          </div>
          <span className="flex items-center gap-1 font-medium text-accent">
            {copy.blog.readMore}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
