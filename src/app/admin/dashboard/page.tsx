import Link from 'next/link';
import { ArrowUpRight, BookOpen, FileText, FilePen, LayoutDashboard, Mail, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getRedis } from '@/lib/redis';
import { ContactMessage } from '@/types/contact';
import { Offerte } from '@/types/offerte';
import { projects } from '@/content/projects';
import { getAllMdxPosts } from '@/content/blog';
import { getAllHowTos } from '@/content/howtos';

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
  trend?: {
    direction: 'up' | 'down' | 'neutral';
    label: string;
  };
  highlight?: boolean;
}

function KpiCard({ title, value, icon, description, trend, highlight }: KpiCardProps) {
  const trendColor =
    trend?.direction === 'up'
      ? 'text-status-success'
      : trend?.direction === 'down'
        ? 'text-status-error'
        : 'text-text-secondary-light dark:text-text-secondary-dark';
  const trendIcon = trend?.direction === 'up' ? '↑' : trend?.direction === 'down' ? '↓' : '→';

  return (
    <div
      className={[
        'rounded-2xl border p-lg transition-all shadow-sm',
        highlight
          ? 'border-l-4 border-l-accent-light dark:border-l-accent-dark border-t-accent-light/30 dark:border-t-accent-dark/30 border-r-accent-light/30 dark:border-r-accent-dark/30 border-b-accent-light/30 dark:border-b-accent-dark/30 bg-accent-light/5 dark:bg-accent-dark/5 shadow-md'
          : 'border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark',
      ].join(' ')}
    >
      <div className="mb-sm flex items-start justify-between">
        <div className="p-xs rounded-xl bg-bg-tertiary-light dark:bg-bg-tertiary-dark">
          {icon}
        </div>
        {trend && (
          <span className={`text-body-sm font-medium ${trendColor}`}>
            {trendIcon} {trend.label}
          </span>
        )}
      </div>
      <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">{title}</p>
      <p className="text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark mt-xs">
        {value}
      </p>
      {description && (
        <p className="text-small text-text-secondary-light dark:text-text-secondary-dark mt-xs">
          {description}
        </p>
      )}
    </div>
  );
}

export default async function AdminDashboardOverviewPage() {
  const session = await getServerSession(authOptions);
  const user = session?.user;
  const displayName = user?.name ?? user?.preferredUsername ?? 'Admin';

  const redis = getRedis();
  let messages: ContactMessage[] = [];
  let offertes: Offerte[] = [];
  const featuredProjects = projects.filter((p) => p.featured).length;
  const posts = getAllMdxPosts();
  const howtos = getAllHowTos();

  if (redis) {
    const raw = await redis.lrange('contact:messages', 0, 99);
    messages = raw
      .map((item) => {
        try {
          return JSON.parse(
            typeof item === 'string' ? item : JSON.stringify(item)
          ) as ContactMessage;
        } catch {
          return null;
        }
      })
      .filter(Boolean) as ContactMessage[];

    try {
      const rawOffertes = await redis.lrange('offertes', 0, -1);
      offertes = rawOffertes
        .map((item) => {
          try {
            return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as Offerte;
          } catch {
            return null;
          }
        })
        .filter(Boolean) as Offerte[];
    } catch { /* empty fallback */ }
  }

  const openOffertes = offertes.filter((o) => o.status === 'verstuurd').length;

  return (
    <>
      {/* Quick Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-sm mb-xl">
        <div>
          <h1 className="text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">
            Dashboard
          </h1>
          <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark mt-xs">
            Welkom terug, {displayName}
          </p>
        </div>
        <div className="flex items-center gap-sm">
          <Link
            href="/admin/dashboard/offertes/nieuw"
            className="inline-flex items-center gap-xs rounded-xl bg-accent-light dark:bg-accent-dark px-md py-sm text-body-sm font-semibold text-secondary-light dark:text-secondary-dark shadow-sm hover:opacity-90 transition-opacity"
          >
            <Plus className="h-4 w-4" />
            Nieuwe offerte
          </Link>
          <Link
            href="/admin/dashboard/messages"
            className="inline-flex items-center gap-xs rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-md py-sm text-body-sm font-medium text-text-primary-light dark:text-text-primary-dark hover:bg-bg-tertiary-light dark:hover:bg-bg-tertiary-dark transition-colors"
          >
            <Mail className="h-4 w-4" />
            Berichten
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <section className="grid gap-md md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Ongelezen berichten"
          value={messages.length}
          icon={<Mail className="h-5 w-5 text-status-error" />}
          description="Actie vereist"
          trend={{
            direction: messages.length > 0 ? 'up' : 'neutral',
            label: messages.length > 0 ? 'ongelezen' : 'alles gelezen',
          }}
          highlight={messages.length > 0}
        />
        <KpiCard
          title="Openstaande offertes"
          value={openOffertes}
          icon={<FilePen className="h-5 w-5 text-accent-light dark:text-accent-dark" />}
          trend={{ direction: 'neutral', label: 'nieuwste eerst' }}
        />
        <KpiCard
          title="Projecten"
          value={projects.length}
          icon={<FileText className="h-5 w-5 text-accent-light dark:text-accent-dark" />}
          description={`Waarvan ${featuredProjects} featured op homepage`}
          trend={{ direction: 'neutral', label: 'actief' }}
        />
        <KpiCard
          title="Blogposts"
          value={posts.length}
          icon={<LayoutDashboard className="h-5 w-5 text-accent-light dark:text-accent-dark" />}
          description="Content klaar voor publicatie"
          trend={{ direction: 'neutral', label: 'gepubliceerd' }}
        />
        <KpiCard
          title="AI How-to's"
          value={howtos.length}
          icon={<BookOpen className="h-5 w-5 text-accent-light dark:text-accent-dark" />}
          description="Langflow, N8N, Claude, Copilot, MCP, Ollama"
          trend={{ direction: 'neutral', label: 'actief' }}
        />
      </section>

      {/* Recent Activity */}
      {messages.length > 0 && (
        <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
          <div className="mb-md flex items-center justify-between">
            <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">
              Recente berichten
            </h2>
            <Link
              href="/admin/dashboard/messages"
              className="text-body-sm text-accent-light dark:text-accent-dark hover:underline flex items-center gap-xs"
            >
              Alle bekijken <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-sm">
            {messages.slice(0, 3).map((msg, i) => (
              <div
                key={i}
                className="flex items-start gap-sm rounded-xl bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-sm"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-light/10 dark:bg-accent-dark/10 text-body-sm font-bold text-accent-light dark:text-accent-dark">
                  {(msg.name ?? '?').charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-body-sm font-medium text-text-primary-light dark:text-text-primary-dark truncate">
                    {msg.name ?? 'Onbekend'} — {msg.subject ?? 'Geen onderwerp'}
                  </p>
                  <p className="text-small text-text-secondary-light dark:text-text-secondary-dark line-clamp-1">
                    {msg.message}
                  </p>
                  <p className="text-caption text-text-secondary-light dark:text-text-secondary-dark mt-xs">
                    {msg.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Content Status + System Status */}
      <section className="grid gap-md xl:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm">
          <div className="mb-md flex items-center gap-sm">
            <FileText className="h-5 w-5 text-accent-light dark:text-accent-dark" />
            <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">
              Content status
            </h2>
          </div>
          <div className="grid gap-md sm:grid-cols-2">
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md">
              <p className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                Portfolio content
              </p>
              <p className="mt-xs text-body font-semibold text-text-primary-light dark:text-text-primary-dark">
                Typed content onder `src/content`
              </p>
              <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                {projects.length} projecten • {featuredProjects} featured • {posts.length} blogposts • {howtos.length} AI how-to&apos;s
              </p>
            </div>
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md">
              <p className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                Volgende contenttaak
              </p>
              <p className="mt-xs text-body font-semibold text-text-primary-light dark:text-text-primary-dark">
                5e blogpost of extra how-to
              </p>
              <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                Schrijf een MDX-post in <code className="rounded bg-bg-primary-light dark:bg-bg-primary-dark px-xs text-small font-mono">src/content/posts/</code> over MCP of Keycloak.
              </p>
            </div>
          </div>
          <div className="mt-md">
            <Link
              href="/admin/dashboard/content"
              className="inline-flex items-center gap-xs rounded-xl border border-border-light dark:border-border-dark px-md py-sm text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark transition-colors hover:border-accent-light/20 dark:hover:border-accent-dark/20 hover:text-accent-light dark:hover:text-accent-dark"
            >
              Naar contentbeheer
            </Link>
          </div>
        </article>

        <article className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm">
          <div className="mb-md flex items-center gap-sm">
            <ShieldCheck className="h-5 w-5 text-accent-light dark:text-accent-dark" />
            <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">
              Systeemstatus
            </h2>
          </div>
          <div className="space-y-sm text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-sm">
              <div className="flex items-center gap-xs mb-xs">
                <span className="h-2 w-2 rounded-full bg-status-success animate-pulse" />
                <p className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">Authenticatie</p>
              </div>
              <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">Keycloak SSO actief (self-hosted) — middleware-bescherming op alle admin-routes.</p>
            </div>
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-sm">
              <div className="flex items-center gap-xs mb-xs">
                <span className="h-2 w-2 rounded-full bg-status-success animate-pulse" />
                <p className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">Kwaliteit</p>
              </div>
              <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">184 unit tests groen — Gate A/B/C CI pipeline actief via GitHub Actions.</p>
            </div>
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-sm">
              <div className="flex items-center gap-xs mb-xs">
                <span className="h-2 w-2 rounded-full bg-status-success animate-pulse" />
                <p className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">AI fleet</p>
              </div>
              <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">10-agent fleet operationeel. Gebruik de execution board en prompt library voor elke beheeractie.</p>
            </div>
          </div>
        </article>
      </section>

      {/* Recommended Actions */}
      <section className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm">
        <div className="mb-md flex items-center gap-sm">
          <Sparkles className="h-5 w-5 text-accent-light dark:text-accent-dark" />
          <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">
            Aanbevolen beheeracties
          </h2>
        </div>
        <div className="grid gap-md md:grid-cols-3">
          <article className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md">
            <div className="flex items-start gap-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-light/20 dark:bg-accent-dark/20 text-small font-bold text-accent-light dark:text-accent-dark">1</span>
              <div>
                <p className="font-semibold text-text-primary-light dark:text-text-primary-dark">E2E tests valideren</p>
                <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                  Start de dev server en draai <code className="rounded bg-bg-primary-light dark:bg-bg-primary-dark px-xs py-0.5 text-small font-mono">npm run e2e</code> om de 5 Playwright specs te valideren.
                </p>
              </div>
            </div>
          </article>
          <article className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md">
            <div className="flex items-start gap-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-light/20 dark:bg-accent-dark/20 text-small font-bold text-accent-light dark:text-accent-dark">2</span>
              <div>
                <p className="font-semibold text-text-primary-light dark:text-text-primary-dark">Blog post toevoegen</p>
                <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                  Maak een 5e MDX-post aan in <code className="rounded bg-bg-primary-light dark:bg-bg-primary-dark px-xs py-0.5 text-small font-mono">src/content/posts/</code> over MCP of Keycloak.
                </p>
              </div>
            </div>
          </article>
          <article className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md">
            <div className="flex items-start gap-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-light/20 dark:bg-accent-dark/20 text-small font-bold text-accent-light dark:text-accent-dark">3</span>
              <div>
                <p className="font-semibold text-text-primary-light dark:text-text-primary-dark">Productie release</p>
                <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                  Voer <code className="rounded bg-bg-primary-light dark:bg-bg-primary-dark px-xs py-0.5 text-small font-mono">node scripts/release-check.js</code> uit voor GO/NO_GO beslissing.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="grid gap-md md:grid-cols-2">
        <Link
          href="/admin/dashboard/messages"
          className="group rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm transition-all hover:border-accent-light/30 dark:hover:border-accent-dark/30 hover:shadow-md"
        >
          <div className="mb-sm flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <Mail className="h-5 w-5 text-accent-light dark:text-accent-dark" />
              <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">
                Berichten bekijken
              </h2>
            </div>
            <ArrowUpRight className="h-4 w-4 text-text-secondary-light dark:text-text-secondary-dark opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
            Open de aparte berichtenpagina om alle contactaanvragen gescheiden van het overzicht te beheren.
          </p>
        </Link>
        <Link
          href="/admin/dashboard/content"
          className="group rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm transition-all hover:border-accent-light/30 dark:hover:border-accent-dark/30 hover:shadow-md"
        >
          <div className="mb-sm flex items-center justify-between">
            <div className="flex items-center gap-sm">
              <FileText className="h-5 w-5 text-accent-light dark:text-accent-dark" />
              <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">
                Contentbeheer
              </h2>
            </div>
            <ArrowUpRight className="h-4 w-4 text-text-secondary-light dark:text-text-secondary-dark opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
            Bekijk de status van projecten en blogcontent op een eigen beheerpagina.
          </p>
        </Link>
      </section>
    </>
  );
}