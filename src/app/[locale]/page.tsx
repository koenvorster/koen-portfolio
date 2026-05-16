import { notFound } from 'next/navigation';
import Home from '@/app/page';
import { isLocale } from '@/content/siteCopy';

interface LocalizedHomePageProps {
  params: Promise<{ locale: string }>;
}

export const revalidate = 3600;

export default async function LocalizedHomePage({ params }: LocalizedHomePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <Home />;
}