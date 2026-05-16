import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectPage, {
  generateMetadata as generateBaseMetadata,
  generateStaticParams as generateBaseStaticParams,
} from '@/app/projects/[slug]/page';
import { isLocale, supportedLocales } from '@/content/siteCopy';

interface LocalizedProjectPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const projectParams = await generateBaseStaticParams();

  return supportedLocales.flatMap((locale) =>
    projectParams.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({ params }: LocalizedProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  return generateBaseMetadata({ params: Promise.resolve({ slug }) });
}

export default async function LocalizedProjectPage({ params }: LocalizedProjectPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <ProjectPage params={Promise.resolve({ slug })} />;
}
