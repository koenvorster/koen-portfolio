'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { MdxPost } from '@/content/blog';
import BlogCard from '@/components/ui/BlogCard';
import { useLocale } from '@/components/common/LocaleProvider';
import { getLocalizedPath } from '@/lib/locale-routing';

interface BlogClientProps {
  initialPosts: MdxPost[];
  allTags: string[];
}

function BlogClientInner({ initialPosts, allTags }: BlogClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { copy, locale } = useLocale();
  const activeTag = searchParams.get('tag');

  const filteredPosts = activeTag
    ? initialPosts.filter((p) => p.tags.includes(activeTag))
    : initialPosts;

  const handleTagClick = (tag: string) => {
    if (tag === activeTag) {
      router.replace(getLocalizedPath('/blog', locale));
    } else {
      router.replace(`${getLocalizedPath('/blog', locale)}?tag=${encodeURIComponent(tag)}`);
    }
  };

  return (
    <>
      {/* Tag cloud */}
      <div className="mb-10 flex flex-wrap gap-2">
        <button
          onClick={() => router.replace(getLocalizedPath('/blog', locale))}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            !activeTag
              ? 'bg-accent text-secondary'
              : 'bg-secondary border border-text-muted/20 text-text-muted hover:border-accent/30 hover:text-accent'
          }`}
        >
          {copy.blog.allLabel}
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => handleTagClick(tag)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeTag === tag
                ? 'bg-accent text-secondary'
                : 'bg-secondary border border-text-muted/20 text-text-muted hover:border-accent/30 hover:text-accent'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Section header */}
      <div className="mb-8 flex items-center gap-3">
        <h2 className="text-xl font-bold text-text-main">
          {activeTag ? `${activeTag}` : copy.blog.allArticles}
        </h2>
        <div className="flex-1 h-px bg-text-muted/10" />
        <span className="text-sm text-text-muted">{filteredPosts.length} {copy.blog.articleCount}</span>
      </div>

      {/* Posts grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div>
      ) : (
        <p className="text-center text-text-muted">{copy.blog.noArticles}</p>
      )}
    </>
  );
}

export default function BlogClient({ initialPosts, allTags }: BlogClientProps) {
  return (
    <Suspense fallback={
      <div className="mb-10 flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <span key={tag} className="px-3 py-1.5 rounded-full bg-secondary border border-text-muted/20 text-text-muted text-xs font-medium">
            {tag}
          </span>
        ))}
      </div>
    }>
      <BlogClientInner initialPosts={initialPosts} allTags={allTags} />
    </Suspense>
  );
}
