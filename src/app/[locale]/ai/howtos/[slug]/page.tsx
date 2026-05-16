import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HowToPage, {
  generateMetadata as generateBaseMetadata,
  generateStaticParams as generateBaseStaticParams,
} from '@/app/ai/howtos/[slug]/page';
import { isLocale, supportedLocales } from '@/content/siteCopy';

interface LocalizedHowToPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const howtos = await generateBaseStaticParams();

  return supportedLocales.flatMap((locale) =>
    howtos.map((howto) => ({ locale, slug: howto.slug })),
  );
}

export async function generateMetadata({ params }: LocalizedHowToPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  return generateBaseMetadata({ params: Promise.resolve({ slug }) });
}

export default async function LocalizedHowToPage({ params }: LocalizedHowToPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <HowToPage params={Promise.resolve({ slug })} />;
}
