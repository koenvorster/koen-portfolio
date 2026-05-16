import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HowTosPage, { generateMetadata as generateBaseMetadata } from '@/app/ai/howtos/page';
import { isLocale } from '@/content/siteCopy';

interface LocalizedHowTosPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocalizedHowTosPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  return generateBaseMetadata();
}

export default async function LocalizedHowTosPage({ params }: LocalizedHowTosPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <HowTosPage />;
}
