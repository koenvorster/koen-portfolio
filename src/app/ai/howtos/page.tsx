import type { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { getAllHowTos } from '@/content/howtos';
import type { HowToMeta } from '@/content/howtos';
import { getServerLocale } from '@/lib/locale';
import { getAlternatesMetadata } from '@/lib/metadata';
import { HowTosClient } from './HowTosClient';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return {
    title: locale === 'nl' ? 'AI How-to Guides' : 'AI How-to Guides',
    description:
      locale === 'nl'
        ? 'Praktische how-to guides voor Langflow, n8n, Ollama, Claude, MCP en meer.'
        : 'Practical how-to guides for Langflow, n8n, Ollama, Claude, MCP, and more.',
    alternates: getAlternatesMetadata('/ai/howtos', locale),
  };
}

export default async function HowTosPage() {
  const locale = await getServerLocale();
  const allHowTos = getAllHowTos();
  const howtosMeta: HowToMeta[] = allHowTos.map(({ content: _content, ...meta }) => meta);

  return (
    <main className="min-h-screen bg-secondary pb-24 pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {locale === 'nl' ? 'How-to Guides' : 'How-to Guides'}
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-text-main sm:text-5xl">
            {locale === 'nl' ? 'AI Tools in de Praktijk' : 'AI Tools in Practice'}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
            {locale === 'nl'
              ? 'Stap-voor-stap guides voor de tools die ik gebruik: van lokale AI met Ollama tot visuele pipelines met Langflow en automatisering met n8n.'
              : 'Step-by-step guides for the tools I use: from local AI with Ollama to visual pipelines with Langflow and automation with n8n.'}
          </p>
        </header>

        <HowTosClient howtos={howtosMeta} locale={locale} />
      </div>
    </main>
  );
}
