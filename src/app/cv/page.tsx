import type { Metadata } from 'next';
import Link from 'next/link';
import { Download, ExternalLink, Mail, MapPin, GitBranch } from 'lucide-react';
import { getTimeline } from '@/content/experience';
import { skills } from '@/content/skills';
import { getServerLocale } from '@/lib/locale';
import { getLocalizedPath } from '@/lib/locale-routing';
import { getAbsoluteUrl, getAlternatesMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  const isNl = locale === 'nl';

  return {
    title: isNl ? 'CV | Koen Vorsters' : 'Resume | Koen Vorsters',
    description: isNl
      ? 'Curriculum vitae van Koen Vorsters — AI Builder, Product Engineer en Full-Stack Developer.'
      : 'Resume of Koen Vorsters — AI Builder, Product Engineer and Full-Stack Developer.',
    alternates: getAlternatesMetadata('/cv', locale),
    openGraph: {
      title: isNl ? 'CV | Koen Vorsters' : 'Resume | Koen Vorsters',
      description: isNl
        ? 'Koen Vorsters — AI Builder · Product Engineer · Full-Stack Developer. Gebaseerd in België.'
        : 'Koen Vorsters — AI Builder · Product Engineer · Full-Stack Developer. Based in Belgium.',
      url: getAbsoluteUrl(getLocalizedPath('/cv', locale)),
    },
  };
}

const categoryLabels: Record<string, { nl: string; en: string }> = {
  frontend: { nl: 'Frontend', en: 'Frontend' },
  backend: { nl: 'Backend', en: 'Backend' },
  'ai-iot': { nl: 'AI & IoT', en: 'AI & IoT' },
  tools: { nl: 'Tools & DevOps', en: 'Tools & DevOps' },
};

export default async function CvPage() {
  const locale = await getServerLocale();
  const isNl = locale === 'nl';
  const timeline = getTimeline(locale);

  const categories = ['frontend', 'backend', 'ai-iot', 'tools'] as const;

  return (
    <main className="min-h-screen bg-secondary pb-24 pt-20">
      {/* Background glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-text-main mb-2">
              Koen Vorsters
            </h1>
            <p className="text-lg text-accent font-semibold mb-4">
              AI Builder · Product Engineer · Full-Stack Developer
            </p>
            <div className="flex flex-col gap-2 text-sm text-text-muted">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                {isNl ? 'België — Remote internationaal' : 'Belgium — Remote internationally'}
              </span>
              <a
                href="mailto:koen@vorsters.dev"
                className="flex items-center gap-2 hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent rounded"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                koen@vorsters.dev
              </a>
              <a
                href="https://koenvorsters.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent rounded"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                koenvorsters.dev
              </a>
              <a
                href="https://github.com/koenvorsters"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent rounded"
              >
                <GitBranch className="w-4 h-4 shrink-0" aria-hidden="true" />
                github.com/koenvorsters
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            <a
              href="/koen-vorsters-cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-secondary hover:bg-accent/90 transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label={isNl ? 'Download CV als PDF' : 'Download resume as PDF'}
            >
              <Download className="w-4 h-4" />
              {isNl ? 'Download PDF' : 'Download PDF'}
            </a>
            <Link
              href={`${getLocalizedPath('/', locale)}#contact`}
              className="inline-flex items-center gap-2 rounded-lg border border-text-muted/20 px-5 py-2.5 text-sm font-medium text-text-muted hover:text-text-main hover:border-text-muted/40 transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {isNl ? 'Neem contact op' : 'Get in touch'}
            </Link>
          </div>
        </div>

        <div className="space-y-12">
          {/* Summary */}
          <section aria-labelledby="cv-summary">
            <h2 id="cv-summary" className="text-xs font-bold uppercase tracking-widest text-accent mb-4 pb-2 border-b border-text-muted/10">
              {isNl ? 'Profiel' : 'Profile'}
            </h2>
            <p className="text-text-muted leading-relaxed">
              {isNl
                ? 'Product Engineer met roots in Elektronica-ICT. Ik bouw intelligente systemen aan het snijvlak van AI, IoT en full-stack development — van multi-agent workflows en lokale LLM-integratie tot realtime IoT-pipelines en schaalbare webplatformen. Beschikbaar voor nieuwe projecten en consultancy-opdrachten.'
                : 'Product Engineer with roots in Electronics-ICT. I build intelligent systems at the intersection of AI, IoT, and full-stack development — from multi-agent workflows and local LLM integration to real-time IoT pipelines and scalable web platforms. Available for new projects and consultancy engagements.'}
            </p>
          </section>

          {/* Experience */}
          <section aria-labelledby="cv-experience">
            <h2 id="cv-experience" className="text-xs font-bold uppercase tracking-widest text-accent mb-6 pb-2 border-b border-text-muted/10">
              {isNl ? 'Werkervaring' : 'Experience'}
            </h2>
            <ol className="space-y-6">
              {timeline.map((item, idx) => (
                <li key={idx} className="grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-4">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider pt-0.5 shrink-0">
                    {item.period}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-text-main">{item.role}</p>
                    <p className="text-sm text-text-muted font-medium mb-1">{item.company}</p>
                    <p className="text-sm text-text-muted leading-relaxed">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Education */}
          <section aria-labelledby="cv-education">
            <h2 id="cv-education" className="text-xs font-bold uppercase tracking-widest text-accent mb-6 pb-2 border-b border-text-muted/10">
              {isNl ? 'Opleiding' : 'Education'}
            </h2>
            <div className="grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-4">
              <span className="text-xs font-semibold text-accent uppercase tracking-wider pt-0.5 shrink-0">
                2020 – 2023
              </span>
              <div>
                <p className="text-sm font-bold text-text-main">
                  {isNl ? 'Bachelor Elektronica-ICT' : 'Bachelor Electronics-ICT'}
                </p>
                <p className="text-sm text-text-muted font-medium mb-1">Thomas More Geel</p>
                <p className="text-sm text-text-muted leading-relaxed">
                  {isNl
                    ? 'Specialisatie in embedded systemen, netwerken en softwareontwikkeling. Afstudeerproject: digital twin met MQTT-controllers en realtime sensordata-pipeline.'
                    : 'Specialisation in embedded systems, networking and software development. Graduation project: digital twin with MQTT controllers and real-time sensor data pipeline.'}
                </p>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section aria-labelledby="cv-skills">
            <h2 id="cv-skills" className="text-xs font-bold uppercase tracking-widest text-accent mb-6 pb-2 border-b border-text-muted/10">
              {isNl ? 'Technische vaardigheden' : 'Technical skills'}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {categories.map((cat) => (
                <div key={cat}>
                  <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
                    {categoryLabels[cat][locale]}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills
                      .filter((s) => s.category === cat)
                      .map((skill) => (
                        <span
                          key={skill.name}
                          className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium"
                        >
                          {skill.name}
                        </span>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Languages */}
          <section aria-labelledby="cv-languages">
            <h2 id="cv-languages" className="text-xs font-bold uppercase tracking-widest text-accent mb-4 pb-2 border-b border-text-muted/10">
              {isNl ? 'Talen' : 'Languages'}
            </h2>
            <div className="flex flex-wrap gap-6 text-sm text-text-muted">
              <span>
                <strong className="text-text-main font-semibold">{isNl ? 'Nederlands' : 'Dutch'}</strong>
                {' — '}
                {isNl ? 'Moedertaal' : 'Native'}
              </span>
              <span>
                <strong className="text-text-main font-semibold">English</strong>
                {' — '}
                {isNl ? 'Vloeiend' : 'Fluent'}
              </span>
            </div>
          </section>

          {/* Projects CTA */}
          <section aria-labelledby="cv-projects-cta" className="rounded-2xl border border-text-muted/10 bg-primary/5 px-8 py-8 text-center">
            <h2 id="cv-projects-cta" className="text-base font-bold text-text-main mb-2">
              {isNl ? 'Bekijk mijn projecten' : 'See my projects'}
            </h2>
            <p className="text-sm text-text-muted mb-5">
              {isNl
                ? 'Meer details over mijn werk en case studies zijn beschikbaar op de portfolio.'
                : 'More details on my work and case studies are available on the portfolio.'}
            </p>
            <Link
              href={getLocalizedPath('/', locale)}
              className="inline-flex items-center gap-2 rounded-lg bg-text-main px-5 py-2.5 text-sm font-bold text-secondary hover:scale-[1.02] transition-transform focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              {isNl ? 'Bekijk portfolio' : 'View portfolio'}
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
