import type { Metadata } from 'next';
import Link from 'next/link';
import { Rss, ArrowRight, Calendar, Clock } from 'lucide-react';
import { getAllMdxPosts } from '@/content/blog';
import BlogClient from '@/components/blog/BlogClient';
import { Newsletter } from '@/components/ui/Newsletter';
import { getLocalizedPath } from '@/lib/locale-routing';
import { getServerLocale } from '@/lib/locale';
import { getSiteCopy } from '@/content/siteCopy';
import { getBlogMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return getBlogMetadata(locale);
}

export default async function BlogPage() {
  const locale = await getServerLocale();
  const copy = getSiteCopy(locale);
  const posts = getAllMdxPosts();
  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags))).sort();
  const [featured] = posts;
  const featuredDate = new Date(featured.date).toLocaleDateString(locale === 'nl' ? 'nl-BE' : 'en-GB', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <main className="min-h-screen bg-secondary pb-24 pt-20">
      {/* Background glows matching Hero.tsx */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
            <Rss className="w-4 h-4" />
            {copy.blog.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-main mb-6">
            Blog
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-text-muted leading-relaxed">
            {copy.blog.intro}
          </p>
        </div>

        {/* Featured hero post */}
        {featured && (
          <div className="mb-16 group relative overflow-hidden rounded-3xl border border-text-muted/10 bg-secondary hover:border-accent/30 transition-all shadow-xl hover:shadow-2xl hover:shadow-accent/5">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-blue-600/5 group-hover:from-accent/10 group-hover:to-blue-600/10 transition-all duration-500" />
            <div className="relative z-10 p-8 sm:p-12 lg:p-16">
              {/* Featured badge */}
              <div className="mb-6 flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-accent text-secondary text-xs font-bold uppercase tracking-wide">
                  {copy.blog.featured}
                </span>
                {featured.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-accent/5 border border-accent/10 text-accent text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <h2 className="mb-4 text-3xl sm:text-4xl font-bold text-text-main group-hover:text-accent transition-colors max-w-3xl leading-tight">
                <Link href={getLocalizedPath(`/blog/${featured.slug}`, locale)}>
                  {featured.title}
                  <span className="absolute inset-0" aria-hidden="true" />
                </Link>
              </h2>

              <p className="mb-8 text-text-muted text-lg leading-relaxed max-w-2xl">
                {featured.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" aria-hidden="true" />{featuredDate}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" aria-hidden="true" />{featured.readingTime} {copy.blog.minutesRead}</span>
                <span className="flex items-center gap-2 font-semibold text-accent ml-auto">
                  {copy.blog.readArticle} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        )}

        <BlogClient initialPosts={posts} allTags={allTags} />

        {/* Newsletter opt-in */}
        <div className="mt-20">
          <Newsletter />
        </div>
      </div>
    </main>
  );
}
