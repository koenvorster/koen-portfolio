import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CvPage, { generateMetadata as generateBaseMetadata } from '@/app/cv/page';
import { isLocale } from '@/content/siteCopy';

interface LocalizedCvPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocalizedCvPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return generateBaseMetadata();
}

export default async function LocalizedCvPage({ params }: LocalizedCvPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <CvPage />;
}
