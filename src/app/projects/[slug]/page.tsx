import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, ExternalLink, PlayCircle } from 'lucide-react';
import { projects, getLocalizedProject } from '@/content/projects';
import { GithubIcon } from '@/components/icons/BrandIcons';
import { BLUR_PLACEHOLDERS } from '@/lib/blur-placeholders';
import { getServerLocale } from '@/lib/locale';
import { getLocalizedPath } from '@/lib/locale-routing';
import { getAbsoluteUrl, getAlternatesMetadata } from '@/lib/metadata';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getServerLocale();
  const project = getLocalizedProject(slug, locale);
  if (!project) return {};

  return {
    title: `${project.title} | Koen Vorsters`,
    description: project.description,
    alternates: getAlternatesMetadata(`/projects/${slug}`, locale),
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'article',
      locale: locale === 'nl' ? 'nl_BE' : 'en_US',
      url: getAbsoluteUrl(getLocalizedPath(`/projects/${slug}`, locale)),
      images: project.image
        ? [{ url: project.image, width: 1200, height: 630, alt: project.title }]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const locale = await getServerLocale();
  const project = getLocalizedProject(slug, locale);

  if (!project) notFound();

  const { caseStudy } = project;
  const backHref = getLocalizedPath('/', locale) + '#projects';
  const isNl = locale === 'nl';

  return (
    <main className="min-h-screen bg-secondary pb-24 pt-20">
      {/* Background glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors mb-10 focus:outline-none focus:ring-2 focus:ring-accent rounded"
        >
          <ArrowLeft className="w-4 h-4" />
          {isNl ? 'Terug naar projecten' : 'Back to projects'}
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-text-main mb-4 leading-tight">
            {project.title}
          </h1>

          <p className="text-lg text-text-muted leading-relaxed max-w-2xl mb-6">
            {project.description}
          </p>

          {/* External links */}
          <div className="flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-text-muted/20 text-text-muted hover:text-text-main hover:border-text-muted/40 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-secondary text-sm font-medium hover:bg-accent/90 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <ExternalLink className="w-4 h-4" />
                {isNl ? 'Live bekijken' : 'View live'}
              </a>
            )}
            {project.videoId && (
              <a
                href={`https://www.youtube.com/watch?v=${project.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-accent/30 bg-accent/10 text-accent text-sm font-medium hover:bg-accent/20 transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <PlayCircle className="w-4 h-4" />
                {isNl ? 'Bekijk demo' : 'Watch demo'}
              </a>
            )}
          </div>
        </div>

        {/* Hero image */}
        {project.image && (
          <div className="relative mb-12 overflow-hidden rounded-2xl border border-text-muted/10 shadow-xl">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
                priority
                placeholder="blur"
                blurDataURL={BLUR_PLACEHOLDERS.projectShowcase}
              />
            </div>
          </div>
        )}

        {/* Case study */}
        {caseStudy && (
          <div className="space-y-10">
            {/* Problem / Solution */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-text-muted/10 bg-primary/5 p-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
                  {isNl ? 'Uitdaging' : 'Challenge'}
                </h2>
                <p className="text-text-muted leading-relaxed text-sm">{caseStudy.problem}</p>
              </div>
              <div className="rounded-2xl border border-text-muted/10 bg-primary/5 p-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
                  {isNl ? 'Oplossing' : 'Solution'}
                </h2>
                <p className="text-text-muted leading-relaxed text-sm">{caseStudy.solution}</p>
              </div>
            </div>

            {/* Role */}
            <div className="rounded-2xl border border-accent/20 bg-accent/5 px-6 py-5">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mr-3">
                {isNl ? 'Mijn rol' : 'My role'}
              </span>
              <span className="text-sm text-text-muted">{caseStudy.role}</span>
            </div>

            {/* Outcomes */}
            <div>
              <h2 className="text-xl font-bold text-text-main mb-5">
                {isNl ? 'Resultaten' : 'Outcomes'}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {caseStudy.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 rounded-xl border border-text-muted/10 bg-primary/5 p-4"
                  >
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-text-muted leading-relaxed">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech details */}
            <div>
              <h2 className="text-xl font-bold text-text-main mb-5">
                {isNl ? 'Technologie' : 'Technology'}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {caseStudy.techDetails.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl border border-text-muted/10 bg-primary/5 p-4"
                  >
                    <p className="text-sm font-semibold text-text-main mb-1">{tech.name}</p>
                    <p className="text-xs text-text-muted leading-relaxed">{tech.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CTA footer */}
        <div className="mt-16 rounded-2xl border border-text-muted/10 bg-primary/5 px-8 py-10 text-center">
          <p className="text-lg font-semibold text-text-main mb-2">
            {isNl ? 'Interesse in een soortgelijk project?' : 'Interested in a similar project?'}
          </p>
          <p className="text-sm text-text-muted mb-6">
            {isNl
              ? 'Neem contact op — ik bespreek graag hoe ik je kan helpen.'
              : "Get in touch — I'm happy to discuss how I can help."}
          </p>
          <Link
            href={`${getLocalizedPath('/', locale)}#contact`}
            className="inline-flex items-center gap-2 rounded-lg bg-text-main px-6 py-3 text-sm font-bold text-secondary transition-transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            {isNl ? 'Neem contact op' : 'Get in touch'}
          </Link>
        </div>
      </div>
    </main>
  );
}
