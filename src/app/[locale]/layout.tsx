import { notFound } from 'next/navigation';
import { isLocale, supportedLocales } from '@/content/siteCopy';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return children;
}

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}