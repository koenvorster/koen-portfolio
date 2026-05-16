'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MdxPost } from '@/content/blog';
import BlogCard from '@/components/ui/BlogCard';
import { useLocale } from '@/components/common/LocaleProvider';
import { getLocalizedPath } from '@/lib/locale-routing';

interface LatestPostsClientProps {
  posts: MdxPost[];
}

export const LatestPostsClient = ({ posts }: LatestPostsClientProps) => {
  const recent = posts.slice(0, 2);
  const { copy, locale } = useLocale();

  return (
    <>
      <div className="flex items-end justify-between mb-16">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-text-main mb-4"
          >
            {copy.latestPosts.title}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '80px' }}
            viewport={{ once: true }}
            className="h-1 bg-accent rounded-full"
          />
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <Link
            href={getLocalizedPath('/blog', locale)}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-text-muted hover:text-accent border border-text-muted/10 hover:border-accent/30 transition-all"
          >
            {copy.latestPosts.allArticles} <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {recent.map((post, index) => (
          <BlogCard key={post.slug} post={post} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-10 text-center sm:hidden"
      >
        <Link
          href={getLocalizedPath('/blog', locale)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-text-muted/20 text-text-muted hover:text-accent hover:border-accent/30 font-medium transition-all"
        >
          {copy.latestPosts.allArticlesMobile} <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </>
  );
};
