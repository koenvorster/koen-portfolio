import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Bot, BrainCircuit, Building2, CheckCircle2, Compass, FileText, Layers, ListTodo, Network, PackageCheck, SearchCheck, ShieldCheck, Sparkles, TrendingUp, UserCheck, Workflow, Wrench } from 'lucide-react';
import { getAllHowTos } from '@/content/howtos';
import { getAiPageContent } from '@/content/ai';
import { AiSubagentMap, AiWorkshopDiagram } from '@/components/ui/AiWorkshopDiagram';
import { getLocalizedPath } from '@/lib/locale-routing';
import { getServerLocale } from '@/lib/locale';
import { getAiMetadata } from '@/lib/metadata';

const pillarIcons = [BrainCircuit, Bot, Network];
const workshopFlowIcons = [ListTodo, Bot, SearchCheck, FileText, Workflow];

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return getAiMetadata(locale);
}

export default async function AiPage() {
  const locale = await getServerLocale();
  const aiPageContent = getAiPageContent(locale);
  const howtosMeta = getAllHowTos().map(({ content: _content, ...meta }) => meta).slice(0, 3);

  return (
    <main className="bg-secondary px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <section className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,1.1fr)]">
          <div>
            <span className="inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
              {aiPageContent.badge}
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-text-main sm:text-5xl">
              {aiPageContent.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted">
              {aiPageContent.intro}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted">
              {aiPageContent.summary}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href={getLocalizedPath(aiPageContent.pageCtaHref, locale)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-text-main px-6 py-3 text-sm font-bold text-secondary transition-transform hover:scale-[1.02]"
              >
                {aiPageContent.pageCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`${getLocalizedPath('/', locale)}#contact`}
                className="inline-flex items-center justify-center rounded-lg border border-text-muted/15 px-6 py-3 text-sm font-bold text-text-main transition-colors hover:border-accent/20 hover:text-accent"
              >
                {locale === 'nl' ? 'Bespreek een AI-traject' : 'Discuss an AI engagement'}
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-text-muted/10 bg-primary/5 shadow-2xl">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={aiPageContent.showcaseImage}
                alt={aiPageContent.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 52vw"
                priority
              />
            </div>
          </div>
        </section>

        {/* ── Stats bar ─────────────────────────────────────────── */}
        <section
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-text-muted/10 bg-text-muted/10 md:grid-cols-4"
          aria-label={locale === 'nl' ? 'Leertraject in cijfers' : 'Learning journey in numbers'}
        >
          {aiPageContent.stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center justify-center gap-1 bg-secondary px-6 py-8 text-center">
              <span className="text-4xl font-bold text-accent">{stat.value}</span>
              <span className="text-sm text-text-muted">{stat.label}</span>
            </div>
          ))}
        </section>

        {/* ── Journey ───────────────────────────────────────────── */}
        <section aria-label={locale === 'nl' ? 'AI-leertraject' : 'AI learning journey'}>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === 'nl' ? 'Mijn AI-traject' : 'My AI journey'}
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-text-main md:text-4xl">
              {locale === 'nl'
                ? 'Van elektronica-ingenieur naar AI-engineer'
                : 'From electronics engineer to AI engineer'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {locale === 'nl'
                ? 'Geen hype-cursus gevolgd, geen sjablonen gekopieerd. Ik heb AI stap voor stap geleerd door het te bouwen, te breken en te begrijpen — met een technische achtergrond als fundament.'
                : 'No hype course followed, no templates copied. I learned AI step by step by building, breaking, and understanding it — with a technical background as the foundation.'}
            </p>
          </div>
          <ol className="relative mt-10 space-y-0">
            {/* vertical timeline line */}
            <div className="absolute left-5 top-6 hidden h-[calc(100%-3rem)] w-px bg-text-muted/15 md:block" aria-hidden="true" />
            {aiPageContent.journey.map((item, index) => (
              <li key={item.id} className="relative grid gap-6 pb-10 md:grid-cols-[2.5rem,1fr] md:pb-12">
                {/* step circle */}
                <div className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-accent bg-secondary text-sm font-bold text-accent">
                  {index + 1}
                </div>
                <article className="rounded-2xl border border-text-muted/10 bg-secondary p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{item.phase}</p>
                  <h3 className="mt-1 text-lg font-semibold text-text-main">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.tech.map((t) => (
                      <li key={t} className="rounded-full border border-text-muted/15 bg-primary/5 px-3 py-1 text-xs font-medium text-text-main">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {aiPageContent.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? BrainCircuit;

            return (
              <article
                key={pillar.id}
                className="rounded-3xl border border-text-muted/10 bg-primary/5 p-8"
              >
                <Icon className="h-6 w-6 text-accent" />
                <h2 className="mt-4 text-2xl font-semibold text-text-main">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,1.1fr)]">
          <article className="rounded-3xl border border-text-muted/10 bg-primary/5 p-8">
            <div className="flex items-center gap-3">
              <Workflow className="h-5 w-5 text-accent" />
              <h2 className="text-2xl font-semibold text-text-main">{locale === 'nl' ? 'Hoe je hiermee start' : 'How to get started'}</h2>
            </div>
            <div className="mt-6 space-y-5">
              {aiPageContent.workflowSteps.map((step) => (
                <div key={step.id} className="rounded-2xl border border-text-muted/10 bg-secondary p-5">
                  <h3 className="text-lg font-semibold text-text-main">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="overflow-hidden rounded-3xl border border-text-muted/10 bg-primary/5">
            <div className="relative aspect-[16/12] w-full">
              <Image
                src={aiPageContent.architectureImage}
                alt={aiPageContent.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 52vw"
              />
            </div>
            <div className="p-8">
              <h2 className="text-2xl font-semibold text-text-main">{locale === 'nl' ? 'Inspiratie uit echte architectuur' : 'Inspiration from real architecture'}</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {locale === 'nl'
                  ? 'De AI-opbouw vertrekt vanuit een duidelijke structuur: taakdefinitie, modelkeuze, context, tools en validatie. Dat maakt het verschil tussen een demo en een systeem dat bruikbaar blijft.'
                  : 'AI architecture starts from a clear structure: task definition, model choice, context, tools, and validation. That is the difference between a demo and a system that stays useful.'}
              </p>
            </div>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-text-muted/10 bg-primary/5 p-8">
            <h2 className="text-2xl font-semibold text-text-main">{locale === 'nl' ? 'Skills die belangrijk worden' : 'Skills that become important'}</h2>
            <div className="mt-6 space-y-5">
              {aiPageContent.skillAreas.map((skillArea) => (
                <div key={skillArea.id} className="rounded-2xl border border-text-muted/10 bg-secondary p-5">
                  <h3 className="text-lg font-semibold text-text-main">{skillArea.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {skillArea.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-text-muted">
                    {skillArea.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-text-muted/10 bg-primary/5 p-8">
            <h2 className="text-2xl font-semibold text-text-main">{locale === 'nl' ? 'Soorten taalmodellen' : 'Types of language models'}</h2>
            <div className="mt-6 space-y-5">
              {aiPageContent.modelTypes.map((modelType) => (
                <div key={modelType.id} className="rounded-2xl border border-text-muted/10 bg-secondary p-5">
                  <h3 className="text-lg font-semibold text-text-main">{modelType.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {modelType.description}
                  </p>
                  <p className="mt-3 text-sm font-medium text-accent">
                    {modelType.examples.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="rounded-3xl border border-text-muted/10 bg-primary/5 p-8">
          <h2 className="text-2xl font-semibold text-text-main">{locale === 'nl' ? 'Praktisch startplan' : 'Practical starting plan'}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {aiPageContent.gettingStarted.map((step) => (
              <article key={step} className="rounded-2xl border border-text-muted/10 bg-secondary p-5">
                <p className="text-sm leading-relaxed text-text-muted">{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-text-muted/10 bg-primary/5 p-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
              {aiPageContent.workshop.badge}
            </span>
            <h2 className="mt-6 text-3xl font-semibold text-text-main">
              {aiPageContent.workshop.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {aiPageContent.workshop.intro}
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {aiPageContent.workshop.roles.map((role) => (
              <article key={role.id} className="rounded-2xl border border-text-muted/10 bg-secondary p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                  {role.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {role.responsibility}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {aiPageContent.workshop.setupSteps.map((step) => (
              <article key={step.id} className="rounded-2xl border border-text-muted/10 bg-secondary p-5">
                <h3 className="text-lg font-semibold text-text-main">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{step.description}</p>
              </article>
            ))}
          </div>

          <AiWorkshopDiagram locale={locale} workshop={aiPageContent.workshop} />

          <article className="mt-8 rounded-2xl border border-text-muted/10 bg-secondary p-6">
            <h3 className="text-xl font-semibold text-text-main">
              {locale === 'nl' ? 'Zo loopt een feature door het team' : 'How a feature flows through the team'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              {locale === 'nl'
                ? 'Voor niet-technische collega\'s is dit de kern: AI vervangt het team niet, maar helpt om een feature sneller van vraag naar gedeelde duidelijkheid te brengen.'
                : 'For non-technical colleagues, this is the core idea: AI does not replace the team; it helps move a feature faster from request to shared clarity.'}
            </p>
            <div className="mt-5 grid gap-4 xl:grid-cols-5">
              {aiPageContent.workshop.practicalFlow.map((step, index) => (
                <div key={step} className="relative">
                  <div className="rounded-2xl border border-text-muted/10 bg-primary/5 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                        {(() => {
                          const Icon = workshopFlowIcons[index] ?? Workflow;
                          return <Icon className="h-5 w-5" />;
                        })()}
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        {locale === 'nl' ? `Stap ${index + 1}` : `Step ${index + 1}`}
                      </p>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">{step}</p>
                  </div>
                  {index < aiPageContent.workshop.practicalFlow.length - 1 && (
                    <div className="pointer-events-none absolute right-[-0.875rem] top-1/2 hidden -translate-y-1/2 xl:flex">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full border border-text-muted/10 bg-secondary text-accent shadow-sm">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </article>

          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            {aiPageContent.workshop.workstreams.map((stream) => (
              <article key={stream.id} className="rounded-2xl border border-text-muted/10 bg-secondary p-6">
                <h3 className="text-xl font-semibold text-text-main">{stream.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{stream.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-text-muted">
                  {stream.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <AiSubagentMap locale={locale} workshop={aiPageContent.workshop} />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-text-muted/10 bg-secondary p-6">
              <h3 className="text-xl font-semibold text-text-main">
                {locale === 'nl' ? 'Van Jira naar Confluence' : 'From Jira to Confluence'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {locale === 'nl'
                  ? 'De praktische flow is eenvoudig: PO en business vullen het sprintboard, de agent leest de context, structureert de feature, en schrijft de analyse terug naar een Confluence-pagina die het team verder gebruikt.'
                  : 'The practical flow is simple: PO and business populate the sprint board, the agent reads the context, structures the feature, and writes the analysis back to a Confluence page the team can keep using.'}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-text-muted">
                {aiPageContent.workshop.documentationLoop.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-text-muted/10 bg-secondary p-6">
              <h3 className="text-xl font-semibold text-text-main">
                {locale === 'nl' ? 'AI-testing voor loonverwerking' : 'AI testing for payroll processing'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {locale === 'nl'
                  ? 'Complexe payrolllogica is een sterk voorbeeld van waar AI teams helpt: niet om loonregels blind te beslissen, maar om businessregels sneller te analyseren, testgevallen vollediger te maken en risico\'s vroeger te zien.'
                  : 'Complex payroll logic is a strong example of where AI helps teams: not to decide payroll rules blindly, but to analyse business rules faster, expand test coverage, and expose risks earlier.'}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-text-muted">
                {aiPageContent.workshop.payrollTesting.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-6">
            <h3 className="text-xl font-semibold text-text-main">
              {aiPageContent.workshop.payrollExample.title}
            </h3>
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-text-muted/10 bg-secondary p-5">
                <p className="text-sm font-semibold text-text-main">
                  {locale === 'nl' ? 'Situatie' : 'Situation'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {aiPageContent.workshop.payrollExample.situation}
                </p>
              </div>
              <div className="rounded-2xl border border-text-muted/10 bg-secondary p-5">
                <p className="text-sm font-semibold text-text-main">
                  {locale === 'nl' ? 'Wat de agent doet' : 'What the agent does'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {aiPageContent.workshop.payrollExample.agentAction}
                </p>
              </div>
              <div className="rounded-2xl border border-text-muted/10 bg-secondary p-5">
                <p className="text-sm font-semibold text-text-main">
                  {locale === 'nl' ? 'Verwachte uitkomst' : 'Expected outcome'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {aiPageContent.workshop.payrollExample.expectedOutcome}
                </p>
              </div>
            </div>
          </article>

          <section className="mt-8 rounded-2xl border border-text-muted/10 bg-secondary p-6">
            <h3 className="text-xl font-semibold text-text-main">
              {locale === 'nl' ? 'Concrete payroll testcases en edge cases' : 'Concrete payroll test cases and edge cases'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              {locale === 'nl'
                ? 'Dit is waar AI extra nuttig wordt voor PHR-teams: niet alleen regels samenvatten, maar ook testgevallen voorstellen die anders gemakkelijk vergeten worden in complexe loonverwerking.'
                : 'This is where AI becomes especially useful for PHR teams: not only summarising rules, but also proposing test cases that are easy to miss in complex payroll processing.'}
            </p>
            <div className="mt-5 grid gap-4 xl:grid-cols-3">
              {aiPageContent.workshop.payrollTestCases.map((testCase) => (
                <article key={testCase.id} className="rounded-2xl border border-text-muted/10 bg-primary/5 p-5">
                  <h4 className="text-lg font-semibold text-text-main">{testCase.title}</h4>
                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        {locale === 'nl' ? 'Input' : 'Input'}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">{testCase.input}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        {locale === 'nl' ? 'Businessregel' : 'Business rule'}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">{testCase.rule}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        {locale === 'nl' ? 'Verwachte uitkomst' : 'Expected outcome'}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">{testCase.expected}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </section>

        <section className="mx-auto mt-24 max-w-6xl" aria-label={locale === 'nl' ? 'Enterprise AI capabilities' : 'Enterprise AI capabilities'}>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === 'nl' ? 'Enterprise AI' : 'Enterprise AI'}
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-text-main md:text-4xl">
              {locale === 'nl'
                ? 'Wat een AI- en IT-bedrijf vandaag levert'
                : 'What an AI and IT company delivers today'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {locale === 'nl'
                ? 'Van strategie tot productie: deze capabilities vormen de basis om AI veilig, schaalbaar en met meetbare impact in een organisatie te brengen.'
                : 'From strategy to production: these capabilities form the foundation to bring AI safely, at scale, and with measurable impact into an organisation.'}
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {aiPageContent.capabilities.map((capability) => (
              <article key={capability.id} className="flex h-full flex-col rounded-2xl border border-text-muted/10 bg-secondary p-6">
                <h3 className="text-lg font-semibold text-text-main">{capability.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{capability.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-text-muted">
                  {capability.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-24 max-w-6xl" aria-label={locale === 'nl' ? 'Industrie use cases' : 'Industry use cases'}>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === 'nl' ? 'Use cases' : 'Use cases'}
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-text-main md:text-4xl">
              {locale === 'nl'
                ? 'AI in herkenbare bedrijfsdomeinen'
                : 'AI in recognisable business domains'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {locale === 'nl'
                ? 'Concrete scenario’s waar agents echte business value leveren, niet als demo maar als deel van de dagelijkse werking.'
                : 'Concrete scenarios where agents deliver real business value, not as a demo but as part of daily operations.'}
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {aiPageContent.industryUseCases.map((useCase) => (
              <article key={useCase.id} className="rounded-2xl border border-text-muted/10 bg-secondary p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{useCase.industry}</p>
                <h3 className="mt-2 text-lg font-semibold text-text-main">
                  {locale === 'nl' ? 'Scenario' : 'Scenario'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{useCase.scenario}</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-text-muted/10 bg-primary/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      {locale === 'nl' ? 'Rol van de agent' : 'Agent role'}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{useCase.agentRole}</p>
                  </div>
                  <div className="rounded-xl border border-accent/20 bg-accent/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      {locale === 'nl' ? 'Business impact' : 'Business impact'}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{useCase.businessImpact}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-24 max-w-6xl" aria-label={locale === 'nl' ? 'AI governance en trust' : 'AI governance and trust'}>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === 'nl' ? 'Governance & trust' : 'Governance & trust'}
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-text-main md:text-4xl">
              {locale === 'nl'
                ? 'AI bouwen die je in productie durft te zetten'
                : 'Building AI you dare to put into production'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {locale === 'nl'
                ? 'Vijf pijlers om security, privacy, kwaliteit, observability en verantwoordelijkheid vanaf dag één in te bouwen.'
                : 'Five pillars to embed security, privacy, quality, observability, and responsibility from day one.'}
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {aiPageContent.governance.map((pillar) => (
              <article key={pillar.id} className="flex h-full flex-col rounded-2xl border border-text-muted/10 bg-secondary p-6">
                <h3 className="text-lg font-semibold text-text-main">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{pillar.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-text-muted">
                  {pillar.controls.map((control) => (
                    <li key={control} className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                      <span>{control}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-24 max-w-6xl" aria-label={locale === 'nl' ? 'AI tech stack' : 'AI tech stack'}>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === 'nl' ? 'Tech stack' : 'Tech stack'}
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-text-main md:text-4xl">
              {locale === 'nl'
                ? 'De lagen waaruit een moderne AI-oplossing bestaat'
                : 'The layers that make up a modern AI solution'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {locale === 'nl'
                ? 'Van model tot integratie: een referentiearchitectuur waarmee je gericht keuzes kan maken per laag.'
                : 'From model to integration: a reference architecture that lets you make focused choices per layer.'}
            </p>
          </div>
          <div className="mt-10 space-y-4">
            {aiPageContent.techStack.map((layer, index) => (
              <article key={layer.id} className="grid gap-4 rounded-2xl border border-text-muted/10 bg-secondary p-6 md:grid-cols-[auto,1fr,1.2fr] md:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-sm font-semibold text-accent">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-text-main">{layer.layer}</h3>
                </div>
                <p className="text-sm leading-relaxed text-text-muted">{layer.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {layer.examples.map((example) => (
                    <li key={example} className="rounded-full border border-text-muted/15 bg-primary/5 px-3 py-1 text-xs font-medium text-text-main">
                      {example}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-24 max-w-6xl" aria-label={locale === 'nl' ? 'AI maturity' : 'AI maturity'}>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === 'nl' ? 'AI maturity' : 'AI maturity'}
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-text-main md:text-4xl">
              {locale === 'nl'
                ? 'Van eerste experiment naar AI als platform'
                : 'From first experiment to AI as a platform'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {locale === 'nl'
                ? 'Drie fases om een organisatie stap voor stap volwassener te maken in het gebruik van AI en agents.'
                : 'Three stages to grow an organisation step by step toward mature use of AI and agents.'}
            </p>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {aiPageContent.maturity.map((stage, index) => (
              <li key={stage.id} className="relative flex h-full flex-col rounded-2xl border border-text-muted/10 bg-secondary p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-sm font-semibold text-accent">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-text-main">{stage.stage}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">{stage.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-text-muted">
                  {stage.signals.map((signal) => (
                    <li key={signal} className="flex items-start gap-2">
                      <Compass className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                      <span>{signal}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Services ──────────────────────────────────────────── */}
        <section className="mx-auto mt-24 max-w-6xl" aria-label={locale === 'nl' ? 'AI-diensten' : 'AI services'}>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === 'nl' ? 'Wat ik lever' : 'What I deliver'}
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-text-main md:text-4xl">
              {locale === 'nl'
                ? 'Concrete AI-diensten voor developers en teams'
                : 'Concrete AI services for developers and teams'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-muted">
              {locale === 'nl'
                ? 'Van eerste workshop tot productiewaardige agentsetup — dit zijn de diensten die ik lever, met concrete deliverables en een duidelijke doelgroep.'
                : 'From first workshop to production-grade agent setup — these are the services I deliver, with concrete deliverables and a clear target audience.'}
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {aiPageContent.services.map((service) => (
              <article key={service.id} className="group flex h-full flex-col rounded-2xl border border-text-muted/10 bg-secondary p-6 transition-colors hover:border-accent/30">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{service.tagline}</p>
                <h3 className="mt-2 text-lg font-semibold text-text-main">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">{service.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-text-muted">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <PackageCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 rounded-xl border border-accent/10 bg-accent/5 px-4 py-3">
                  <span className="flex items-start gap-2 text-xs text-text-muted">
                    <UserCheck className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-accent" aria-hidden="true" />
                    {service.ideal}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── How-to Guides ─────────────────────────────────────── */}
        <section className="mx-auto mt-24 max-w-6xl" aria-label={locale === 'nl' ? 'How-to guides' : 'How-to guides'}>
          <div className="flex items-end justify-between gap-4">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {locale === 'nl' ? 'How-to guides' : 'How-to guides'}
              </span>
              <h2 className="mt-4 text-3xl font-semibold text-text-main md:text-4xl">
                {locale === 'nl' ? 'AI Tools in de Praktijk' : 'AI Tools in Practice'}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                {locale === 'nl'
                  ? 'Stap-voor-stap handleidingen voor de tools die ik gebruik — van lokale AI tot automatisering en agent-protocollen.'
                  : 'Step-by-step guides for the tools I use — from local AI to automation and agent protocols.'}
              </p>
            </div>
            <Link
              href={getLocalizedPath('/ai/howtos', locale)}
              className="hidden shrink-0 items-center gap-2 rounded-lg border border-text-muted/15 px-5 py-2.5 text-sm font-semibold text-text-main transition-colors hover:border-accent/30 hover:text-accent sm:inline-flex"
            >
              {locale === 'nl' ? 'Alle guides' : 'All guides'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {howtosMeta.map((howto) => {
              const title = locale === 'nl' ? howto.title : howto.titleEn;
              const excerpt = locale === 'nl' ? howto.excerpt : howto.excerptEn;
              return (
                <Link
                  key={howto.slug}
                  href={getLocalizedPath(`/ai/howtos/${howto.slug}`, locale)}
                  className="group flex flex-col rounded-2xl border border-text-muted/10 bg-secondary p-6 transition-colors hover:border-accent/30"
                >
                  <div
                    className="mb-4 h-1 w-12 rounded-full"
                    style={{ backgroundColor: howto.color }}
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-semibold text-text-main transition-colors group-hover:text-accent">
                    {title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{excerpt}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-accent">
                    {locale === 'nl' ? 'Lees guide' : 'Read guide'}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 sm:hidden">
            <Link
              href={getLocalizedPath('/ai/howtos', locale)}
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              {locale === 'nl' ? 'Alle guides bekijken' : 'View all guides'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ── Bottom CTA ────────────────────────────────────────── */}
        <section
          className="mx-auto mt-24 max-w-6xl overflow-hidden rounded-3xl border border-accent/20 bg-accent/5 px-8 py-16 text-center"
          aria-label={locale === 'nl' ? 'Samenwerken' : 'Work together'}
        >
          <Sparkles className="mx-auto h-10 w-10 text-accent" aria-hidden="true" />
          <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold leading-tight text-text-main md:text-4xl">
            {aiPageContent.bottomCta.headline}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-muted">
            {aiPageContent.bottomCta.sub}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={getLocalizedPath(aiPageContent.bottomCta.primaryHref, locale)}
              className="inline-flex items-center gap-2 rounded-lg bg-text-main px-7 py-3 text-sm font-bold text-secondary transition-transform hover:scale-[1.02]"
            >
              {aiPageContent.bottomCta.primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={getLocalizedPath(aiPageContent.bottomCta.secondaryHref, locale)}
              className="inline-flex items-center gap-2 rounded-lg border border-text-muted/20 bg-secondary px-7 py-3 text-sm font-semibold text-text-main transition-colors hover:border-accent/40"
            >
              {aiPageContent.bottomCta.secondaryLabel}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}