import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AiPage, { generateMetadata as generateBaseMetadata } from '@/app/ai/page';
import { isLocale } from '@/content/siteCopy';

interface LocalizedAiPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocalizedAiPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  return generateBaseMetadata();
}

export default async function LocalizedAiPage({ params }: LocalizedAiPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <AiPage />;
}