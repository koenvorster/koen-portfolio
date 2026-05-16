import {
  ArrowRight,
  Bot,
  FileText,
  ListTodo,
  Network,
  ScrollText,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from 'lucide-react';
import type { AiWorkshop } from '@/content/ai';
import type { Locale } from '@/content/siteCopy';

interface AiWorkshopDiagramProps {
  locale: Locale;
  workshop: AiWorkshop;
}

export function AiWorkshopDiagram({ locale, workshop }: AiWorkshopDiagramProps) {
  const labels =
    locale === 'nl'
      ? {
          title: 'Visueel schema van de PHR-workshop',
          intro:
            'Dit schema toont hoe een featurevraag van PO of business door Claude Good Boy en de subagents loopt, en terugkomt als bruikbare analyse, documentatie en QA-output.',
          request: 'Vraag van PO & business',
          board: 'Jira sprintboard',
          orchestrator: 'Claude Good Boy orchestrator',
          orchestratorCopy: 'Leest context, verdeelt taken en bundelt output.',
          outputs: 'Teamoutput',
          confluence: 'Confluence documentatie',
          qa: 'QA scenario\'s',
          delivery: 'Shared delivery clarity',
          subagents: 'Subagent map',
          inputs: 'Ontvangt',
          outputsLabel: 'Levert op',
        }
      : {
          title: 'Visual schema of the PHR workshop',
          intro:
            'This schema shows how a feature request from PO or business flows through Claude Good Boy and the subagents, and comes back as usable analysis, documentation, and QA output.',
          request: 'Request from PO & business',
          board: 'Jira sprint board',
          orchestrator: 'Claude Good Boy orchestrator',
          orchestratorCopy: 'Reads context, distributes tasks, and bundles output.',
          outputs: 'Team output',
          confluence: 'Confluence documentation',
          qa: 'QA scenarios',
          delivery: 'Shared delivery clarity',
          subagents: 'Subagent map',
          inputs: 'Receives',
          outputsLabel: 'Delivers',
        };

  const subagentVisuals = [
    { id: 'subagent-analysis', Icon: SearchCheck, accent: 'from-sky-500/15 to-cyan-500/10' },
    { id: 'subagent-documentation', Icon: ScrollText, accent: 'from-emerald-500/15 to-teal-500/10' },
    { id: 'subagent-qa', Icon: Target, accent: 'from-amber-500/15 to-orange-500/10' },
  ];

  const outputCards = [
    { id: 'output-confluence', title: labels.confluence, Icon: FileText },
    { id: 'output-qa', title: labels.qa, Icon: ShieldCheck },
    { id: 'output-delivery', title: labels.delivery, Icon: Sparkles },
  ];

  return (
    <section className="mt-8 rounded-3xl border border-text-muted/10 bg-secondary p-6 lg:p-8">
      <div className="max-w-3xl">
        <h3 className="text-2xl font-semibold text-text-main">{labels.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-text-muted">{labels.intro}</p>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[0.85fr_1.1fr_1fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-text-muted/10 bg-primary/5 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <Workflow className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-text-main">{labels.request}</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              {workshop.roles[0]?.responsibility}
            </p>
          </div>

          <div className="rounded-2xl border border-text-muted/10 bg-primary/5 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <ListTodo className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-text-main">{labels.board}</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">{workshop.practicalFlow[0]}</p>
          </div>
        </div>

        <div className="relative rounded-[2rem] border border-accent/20 bg-accent/5 p-6 shadow-lg">
          <div className="absolute left-[-1.5rem] top-1/2 hidden h-px w-6 bg-accent/40 xl:block" />
          <div className="absolute right-[-1.5rem] top-1/2 hidden h-px w-6 bg-accent/40 xl:block" />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-secondary text-accent shadow-sm">
            <Bot className="h-7 w-7" />
          </div>
          <h4 className="mt-5 text-2xl font-semibold text-text-main">{labels.orchestrator}</h4>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">{labels.orchestratorCopy}</p>

          <div className="mt-6 space-y-3">
            {workshop.setupSteps.slice(0, 3).map((step) => (
              <div key={step.id} className="rounded-2xl border border-text-muted/10 bg-secondary p-4">
                <p className="text-sm font-semibold text-text-main">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {workshop.subagents.map((subagent, index) => {
            const visual = subagentVisuals[index] ?? subagentVisuals[0];
            const Icon = visual.Icon;

            return (
              <div key={subagent.id} className={`rounded-2xl border border-text-muted/10 bg-gradient-to-br ${visual.accent} p-[1px]`}>
                <div className="rounded-[calc(1rem-1px)] bg-secondary p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold text-text-main">{subagent.name}</p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{subagent.purpose}</p>
                  <div className="mt-4 rounded-xl border border-text-muted/10 bg-primary/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                      {labels.outputsLabel}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{subagent.output}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <div className="flex items-center gap-3">
          <Network className="h-5 w-5 text-accent" />
          <h4 className="text-lg font-semibold text-text-main">{labels.outputs}</h4>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {outputCards.map(({ id, title, Icon }) => (
            <div key={id} className="rounded-2xl border border-text-muted/10 bg-primary/5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-sm font-semibold text-text-main">{title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiSubagentMap({ locale, workshop }: AiWorkshopDiagramProps) {
  const labels = locale === 'nl'
    ? {
        title: 'Visuele kaart van de subagents',
        intro: 'Elke subagent heeft een duidelijke taak, krijgt gerichte input, en levert iets op waar business, delivery en QA meteen mee verder kunnen.',
        inputs: 'Ontvangt',
        outputs: 'Levert op',
      }
    : {
        title: 'Visual map of the subagents',
        intro: 'Each subagent has one clear task, receives focused input, and delivers something business, delivery, and QA can act on immediately.',
        inputs: 'Receives',
        outputs: 'Delivers',
      };

  const subagentVisuals = [
    { id: 'subagent-analysis', Icon: SearchCheck, accent: 'from-sky-500/15 to-cyan-500/10' },
    { id: 'subagent-documentation', Icon: ScrollText, accent: 'from-emerald-500/15 to-teal-500/10' },
    { id: 'subagent-qa', Icon: Target, accent: 'from-amber-500/15 to-orange-500/10' },
  ];

  return (
    <section className="mt-8 rounded-3xl border border-text-muted/10 bg-secondary p-6 lg:p-8">
      <div className="max-w-3xl">
        <h3 className="text-2xl font-semibold text-text-main">{labels.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-text-muted">{labels.intro}</p>
      </div>

      <div className="mt-8 grid gap-5 xl:grid-cols-3">
        {workshop.subagents.map((subagent, index) => {
          const visual = subagentVisuals[index] ?? subagentVisuals[0];
          const Icon = visual.Icon;

          return (
            <article key={subagent.id} className={`rounded-3xl border border-text-muted/10 bg-gradient-to-br ${visual.accent} p-[1px] shadow-lg`}>
              <div className="flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-secondary p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Agent</p>
                      <h4 className="mt-1 text-lg font-semibold text-text-main">{subagent.name}</h4>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-text-muted">{subagent.purpose}</p>

                <div className="mt-5 rounded-2xl border border-text-muted/10 bg-primary/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{labels.inputs}</p>
                  <ul className="mt-3 space-y-2 text-sm text-text-muted">
                    {subagent.inputs.map((input) => (
                      <li key={input} className="flex gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                        <span>{input}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-center text-accent/70">
                  <ArrowRight className="h-4 w-4 rotate-90" />
                </div>

                <div className="rounded-2xl border border-accent/15 bg-accent/5 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{labels.outputs}</p>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">{subagent.output}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}