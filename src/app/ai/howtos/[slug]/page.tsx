import type { Metadata } from 'next';
import type { ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react';
import { compileMDX } from 'next-mdx-remote/rsc';
import { getAllHowTos, getHowTo } from '@/content/howtos';
import { getLocalizedPath } from '@/lib/locale-routing';
import { getServerLocale } from '@/lib/locale';
import { getSiteCopy } from '@/content/siteCopy';
import { getAbsoluteUrl, getAlternatesMetadata } from '@/lib/metadata';

interface HowToPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllHowTos().map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: HowToPageProps): Promise<Metadata> {
  const { slug } = await params;
  const howto = getHowTo(slug);
  const locale = await getServerLocale();
  if (!howto) return {};

  const title = locale === 'nl' ? howto.title : howto.titleEn;
  const excerpt = locale === 'nl' ? howto.excerpt : howto.excerptEn;

  return {
    title: `${title} | Koen Vorsters`,
    description: excerpt,
    alternates: getAlternatesMetadata(`/ai/howtos/${howto.slug}`, locale),
    openGraph: {
      title,
      description: excerpt,
      type: 'article',
      locale: locale === 'nl' ? 'nl_BE' : 'en_US',
      url: getAbsoluteUrl(getLocalizedPath(`/ai/howtos/${howto.slug}`, locale)),
      publishedTime: howto.date,
      tags: howto.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: excerpt,
    },
  };
}

const mdxComponents = {
  h1: (props: ComponentPropsWithoutRef<'h1'>) => (
    <h1 className="mb-6 text-3xl font-extrabold leading-tight text-text-main sm:text-4xl" {...props} />
  ),
  h2: (props: ComponentPropsWithoutRef<'h2'>) => (
    <h2 className="mb-4 mt-10 text-2xl font-bold text-text-main" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<'h3'>) => (
    <h3 className="mb-3 mt-8 text-xl font-semibold text-text-main" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<'p'>) => (
    <p className="mb-6 leading-8 text-text-muted" {...props} />
  ),
  a: (props: ComponentPropsWithoutRef<'a'>) => (
    <a className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<'ul'>) => (
    <ul className="mb-6 list-disc space-y-2 pl-6 text-text-muted marker:text-accent" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<'ol'>) => (
    <ol className="mb-6 list-decimal space-y-2 pl-6 text-text-muted marker:text-accent" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<'li'>) => <li className="pl-1" {...props} />,
  blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote className="mb-6 border-l-4 border-accent pl-6 italic text-text-muted" {...props} />
  ),
  pre: (props: ComponentPropsWithoutRef<'pre'>) => (
    <pre className="mb-6 overflow-x-auto rounded-2xl border border-border bg-surface px-5 py-4 text-sm text-text-main" {...props} />
  ),
  code: (props: ComponentPropsWithoutRef<'code'>) => (
    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-text-main" {...props} />
  ),
  table: (props: ComponentPropsWithoutRef<'table'>) => (
    <div className="mb-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<'th'>) => (
    <th className="border border-text-muted/20 bg-primary/5 px-4 py-2 text-left font-semibold text-text-main" {...props} />
  ),
  td: (props: ComponentPropsWithoutRef<'td'>) => (
    <td className="border border-text-muted/20 px-4 py-2 text-text-muted" {...props} />
  ),
};

export default async function HowToPage({ params }: HowToPageProps) {
  const { slug } = await params;
  const howto = getHowTo(slug);
  const locale = await getServerLocale();
  const copy = getSiteCopy(locale);

  if (!howto) notFound();

  const { content } = await compileMDX({
    source: howto.content,
    components: mdxComponents,
  });

  const title = locale === 'nl' ? howto.title : howto.titleEn;
  const excerpt = locale === 'nl' ? howto.excerpt : howto.excerptEn;

  const formattedDate = new Date(howto.date).toLocaleDateString(
    locale === 'nl' ? 'nl-BE' : 'en-GB',
    { year: 'numeric', month: 'long', day: 'numeric' },
  );

  const difficultyMap = {
    beginner: { nl: 'Beginner', en: 'Beginner' },
    intermediate: { nl: 'Gevorderd', en: 'Intermediate' },
    advanced: { nl: 'Gevorderd+', en: 'Advanced' },
  };
  const diffLabel = difficultyMap[howto.difficulty];

  // Related how-tos: same category, excluding current
  const related = getAllHowTos()
    .filter((h) => h.slug !== howto.slug && h.category === howto.category)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-secondary pb-24 pt-20">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href={getLocalizedPath('/ai/howtos', locale)}
          className="mb-10 inline-flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {locale === 'nl' ? 'Alle how-to guides' : 'All how-to guides'}
        </Link>

        {/* Header */}
        <header className="mb-12">
          {/* Color bar */}
          <div
            className="mb-4 h-1 w-16 rounded-full"
            style={{ backgroundColor: howto.color }}
            aria-hidden="true"
          />

          {/* Tags */}
          <div className="mb-4 flex flex-wrap gap-2">
            {howto.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 rounded-full border border-accent/10 bg-accent/5 px-2.5 py-0.5 text-xs font-medium text-accent"
              >
                <Tag className="h-3 w-3" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mb-6 text-3xl font-extrabold leading-tight text-text-main sm:text-4xl">
            {title}
          </h1>

          <p className="mb-6 text-lg leading-relaxed text-text-muted">{excerpt}</p>

          <div className="flex flex-wrap items-center gap-4 border-t border-text-muted/10 pt-6 text-sm text-text-muted">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {howto.readingTime} {copy.blog.minutesRead}
            </span>
            <span className="rounded-full border border-accent/20 bg-accent/5 px-2.5 py-0.5 text-xs font-medium text-accent">
              {locale === 'nl' ? diffLabel.nl : diffLabel.en}
            </span>
          </div>
        </header>

        {/* Content */}
        <div className="prose-lg">{content}</div>

        {/* Related guides */}
        {related.length > 0 && (
          <aside className="mt-16">
            <h2 className="mb-6 text-xl font-semibold text-text-main">
              {locale === 'nl' ? 'Gerelateerde guides' : 'Related guides'}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={getLocalizedPath(`/ai/howtos/${r.slug}`, locale)}
                  className="group rounded-2xl border border-text-muted/10 bg-secondary p-5 transition-colors hover:border-accent/30"
                >
                  <div
                    className="mb-3 h-0.5 w-8 rounded-full"
                    style={{ backgroundColor: r.color }}
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-text-main group-hover:text-accent transition-colors">
                    {locale === 'nl' ? r.title : r.titleEn}
                  </p>
                  <p className="mt-1 text-xs text-text-muted">
                    {r.readingTime} {copy.blog.minutesRead}
                  </p>
                </Link>
              ))}
            </div>
          </aside>
        )}

        {/* Footer CTA */}
        <footer className="mt-16 rounded-2xl border border-accent/20 bg-accent/10 p-8 text-center">
          <p className="mb-4 text-text-muted">{copy.blog.footerPrompt}</p>
          <Link
            href={`${getLocalizedPath('/', locale)}#contact`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-secondary transition-colors hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {copy.blog.footerCta}
          </Link>
        </footer>
      </article>

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: title,
            description: excerpt,
            datePublished: howto.date,
            inLanguage: locale === 'nl' ? 'nl-BE' : 'en-US',
            keywords: howto.tags.join(', '),
            url: getAbsoluteUrl(getLocalizedPath(`/ai/howtos/${howto.slug}`, locale)),
            author: {
              '@type': 'Person',
              name: 'Koen Vorsters',
              url: 'https://koenvorsters.dev',
            },
          }),
        }}
      />
    </main>
  );
}
