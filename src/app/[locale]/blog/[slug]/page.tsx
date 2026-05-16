import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogPostPage, {
  generateMetadata as generateBaseMetadata,
  generateStaticParams as generateBaseStaticParams,
} from '@/app/blog/[slug]/page';
import { isLocale, supportedLocales } from '@/content/siteCopy';

interface LocalizedBlogPostPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const posts = await generateBaseStaticParams();

  return supportedLocales.flatMap((locale) => posts.map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({ params }: LocalizedBlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  return generateBaseMetadata({ params: Promise.resolve({ slug }) });
}

export default async function LocalizedBlogPostPage({ params }: LocalizedBlogPostPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <BlogPostPage params={Promise.resolve({ slug })} />;
}