import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllMdxPosts, MdxPost } from '@/content/blog';
import { getLocalizedPath } from '@/lib/locale-routing';
import { getServerLocale } from '@/lib/locale';
import { getSiteCopy } from '@/content/siteCopy';
import BlogCard from '@/components/ui/BlogCard';

interface RelatedPostsProps {
  currentSlug: string;
  currentTags: string[];
}

export async function RelatedPosts({ currentSlug, currentTags }: RelatedPostsProps) {
  const locale = await getServerLocale();
  const copy = getSiteCopy(locale);
  const allPosts = getAllMdxPosts();

  const related: MdxPost[] = allPosts
    .filter(
      (p) =>
        p.slug !== currentSlug &&
        p.tags.some((t) => currentTags.includes(t))
    )
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <aside aria-label={locale === 'nl' ? 'Gerelateerde artikels' : 'Related articles'} className="mt-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-text-main">
          {locale === 'nl' ? 'Gerelateerde artikels' : 'Related articles'}
        </h2>
        <Link
          href={getLocalizedPath('/blog', locale)}
          className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent rounded"
        >
          {copy.blog.allArticles}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((post, index) => (
          <BlogCard key={post.slug} post={post} index={index} />
        ))}
      </div>
    </aside>
  );
}
