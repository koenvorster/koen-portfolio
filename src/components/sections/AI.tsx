import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, BrainCircuit, Workflow } from 'lucide-react';
import { getAiPageContent } from '@/content/ai';
import { getLocalizedPath } from '@/lib/locale-routing';
import { getServerLocale } from '@/lib/locale';
import { getSiteCopy } from '@/content/siteCopy';

import { AiAgentStatus } from '@/components/ui/AiAgentStatus';

const icons = [BrainCircuit, Bot, Workflow];

export async function AI() {
  const locale = await getServerLocale();
  const copy = getSiteCopy(locale);
  const aiPageContent = getAiPageContent(locale);

  return (
    <section id="ai" className="bg-secondary px-sm py-3xl sm:px-md lg:px-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-3xl">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,1.05fr)]">
          <div>
            <span className="inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
              {aiPageContent.badge}
            </span>
            <h2 className="mt-6 text-3xl font-bold text-text-main sm:text-4xl">
              {aiPageContent.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              {aiPageContent.sectionIntro}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {aiPageContent.pillars.map((pillar, index) => {
                const Icon = icons[index] ?? BrainCircuit;

                return (
                  <article
                    key={pillar.id}
                    className="rounded-2xl border border-text-muted/10 bg-primary/5 p-5"
                  >
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="mt-4 text-lg font-semibold text-text-main">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href={getLocalizedPath(aiPageContent.ctaHref, locale)}
                className="inline-flex items-center gap-2 rounded-lg bg-text-main px-6 py-3 text-sm font-bold text-secondary transition-transform hover:scale-[1.02]"
              >
                {aiPageContent.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="overflow-hidden rounded-[2rem] border border-text-muted/10 bg-primary/5 shadow-xl">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={aiPageContent.showcaseImage}
                  alt={aiPageContent.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-2xl border border-text-muted/10 bg-primary/5 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  {copy.aiSection.startLabel}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {copy.aiSection.startDescription}
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-text-muted/10 bg-primary/5">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={aiPageContent.architectureImage}
                    alt={aiPageContent.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 32vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Agent Fleet Section */}
        <div className="pt-12 border-t border-border-light dark:border-border-dark">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-lg mb-lg">
            <div>
              <h3 className="text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">
                {locale === 'nl' ? 'Live Agent Fleet' : 'Live Agent Fleet'}
              </h3>
              <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark mt-sm">
                {locale === 'nl' 
                  ? 'Deze portfolio wordt continu gemonitord en geoptimaliseerd door een fleet van gespecialiseerde AI agents.' 
                  : 'This portfolio is continuously monitored and optimized by a fleet of specialized AI agents.'}
              </p>
            </div>
            <div className="flex items-center gap-sm px-md py-sm rounded-full bg-status-success/10 border border-status-success/20 text-status-success text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-status-success"></span>
              </span>
              System Active
            </div>
          </div>
          <AiAgentStatus />
        </div>
      </div>
    </section>
  );
}