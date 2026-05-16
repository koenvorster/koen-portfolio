import type { Metadata } from 'next';
import type { ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react';
import { compileMDX } from 'next-mdx-remote/rsc';
import { getAllMdxPosts, getMdxPost } from '@/content/blog';
import { ReadingProgress } from '@/components/blog/ReadingProgress';
import { RelatedPosts } from '@/components/blog/RelatedPosts';
import { getLocalizedPath } from '@/lib/locale-routing';
import { getServerLocale } from '@/lib/locale';
import { getSiteCopy } from '@/content/siteCopy';
import { getAbsoluteUrl, getAlternatesMetadata } from '@/lib/metadata';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllMdxPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getMdxPost(slug);
  const locale = await getServerLocale();
  if (!post) return {};

  return {
    title: `${post.title} | Koen Vorsters`,
    description: post.excerpt,
    alternates: getAlternatesMetadata(`/blog/${post.slug}`, locale),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      locale: locale === 'nl' ? 'nl_BE' : 'en_US',
      url: getAbsoluteUrl(getLocalizedPath(`/blog/${post.slug}`, locale)),
      publishedTime: post.date,
      tags: post.tags,
      images: [
        {
          url: `/og?type=post&slug=${post.slug}&locale=${locale}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [`/og?type=post&slug=${post.slug}&locale=${locale}`],
    },
  };
}

const mdxComponents = {
  h1: (props: ComponentPropsWithoutRef<'h1'>) => <h1 className="mb-6 text-3xl font-extrabold leading-tight text-text-main sm:text-4xl" {...props} />,
  h2: (props: ComponentPropsWithoutRef<'h2'>) => <h2 className="mb-4 mt-10 text-2xl font-bold text-text-main" {...props} />,
  h3: (props: ComponentPropsWithoutRef<'h3'>) => <h3 className="mb-3 mt-8 text-xl font-semibold text-text-main" {...props} />,
  p: (props: ComponentPropsWithoutRef<'p'>) => <p className="mb-6 leading-8 text-text-muted" {...props} />,
  a: (props: ComponentPropsWithoutRef<'a'>) => <a className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent" {...props} />,
  ul: (props: ComponentPropsWithoutRef<'ul'>) => <ul className="mb-6 list-disc space-y-2 pl-6 text-text-muted marker:text-accent" {...props} />,
  ol: (props: ComponentPropsWithoutRef<'ol'>) => <ol className="mb-6 list-decimal space-y-2 pl-6 text-text-muted marker:text-accent" {...props} />,
  li: (props: ComponentPropsWithoutRef<'li'>) => <li className="pl-1" {...props} />,
  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => <blockquote className="mb-6 border-l-4 border-accent pl-6 italic text-text-muted" {...props} />,
  pre: (props: ComponentPropsWithoutRef<'pre'>) => <pre className="mb-6 overflow-x-auto rounded-2xl border border-border bg-surface px-5 py-4 text-sm text-text-main" {...props} />,
  code: (props: ComponentPropsWithoutRef<'code'>) => <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-text-main" {...props} />,
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getMdxPost(slug);
  const locale = await getServerLocale();
  const copy = getSiteCopy(locale);

  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
  });

  const formattedDate = new Date(post.date).toLocaleDateString(locale === 'nl' ? 'nl-BE' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main className="min-h-screen bg-secondary pb-24 pt-20">
      <ReadingProgress />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">

        {/* Back link */}
        <Link
          href={getLocalizedPath('/blog', locale)}
          className="mb-10 inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {copy.blog.backToBlog}
        </Link>

        {/* Header */}
        <header className="mb-12">
          {/* Tags */}
          <div className="mb-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 rounded-full bg-accent/5 border border-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent"
              >
                <Tag className="h-3 w-3" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mb-6 text-3xl font-extrabold leading-tight text-text-main sm:text-4xl">
            {post.title}
          </h1>

          <p className="mb-6 text-lg leading-relaxed text-text-muted">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-4 border-t border-text-muted/10 pt-6 text-sm text-text-muted">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {post.readingTime} {copy.blog.minutesRead}
            </span>
          </div>
        </header>

        {/* Content */}
        <div className="prose-lg">
          {content}
        </div>

        {/* Footer CTA */}
        <footer className="mt-16 rounded-2xl border border-accent/20 bg-accent/10 p-8 text-center">
          <p className="mb-4 text-text-muted">
            {copy.blog.footerPrompt}
          </p>
          <Link
            href={`${getLocalizedPath('/', locale)}#contact`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-secondary transition-colors hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {copy.blog.footerCta}
          </Link>
        </footer>
      </article>

      {/* Related posts */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <RelatedPosts currentSlug={post.slug} currentTags={post.tags} />
      </div>

      {/* JSON-LD BlogPosting */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            inLanguage: locale === 'nl' ? 'nl-BE' : 'en-US',
            keywords: post.tags.join(', '),
            url: getAbsoluteUrl(getLocalizedPath(`/blog/${post.slug}`, locale)),
            author: {
              '@type': 'Person',
              name: 'Koen Vorsters',
              url: 'https://koenvorsters.dev',
            },
            publisher: {
              '@type': 'Person',
              name: 'Koen Vorsters',
              url: 'https://koenvorsters.dev',
            },
            mainEntityOfPage: getAbsoluteUrl(getLocalizedPath(`/blog/${post.slug}`, locale)),
          }),
        }}
      />
    </main>
  );
}
