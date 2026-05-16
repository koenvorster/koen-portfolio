import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogPage, { generateMetadata as generateBaseMetadata } from '@/app/blog/page';
import { isLocale } from '@/content/siteCopy';

interface LocalizedBlogPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocalizedBlogPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  return generateBaseMetadata();
}

export default async function LocalizedBlogPage({ params }: LocalizedBlogPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <BlogPage />;
}