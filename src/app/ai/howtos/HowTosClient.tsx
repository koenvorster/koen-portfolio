'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Search, Tag } from 'lucide-react';
import type { HowToMeta } from '@/content/howtos';

const difficultyLabel: Record<string, { nl: string; en: string; color: string }> = {
  beginner: { nl: 'Beginner', en: 'Beginner', color: 'text-green-600 bg-green-50 border-green-200' },
  intermediate: { nl: 'Gevorderd', en: 'Intermediate', color: 'text-yellow-700 bg-yellow-50 border-yellow-200' },
  advanced: { nl: 'Gevorderd+', en: 'Advanced', color: 'text-red-600 bg-red-50 border-red-200' },
};

interface HowTosClientProps {
  howtos: HowToMeta[];
  locale: 'nl' | 'en';
}

export function HowTosClient({ howtos, locale }: HowTosClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(howtos.map((h) => h.category)));
    return cats;
  }, [howtos]);

  const filtered = useMemo(() => {
    return howtos.filter((h) => {
      const matchesCategory = selectedCategory === 'all' || h.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        (locale === 'nl' ? h.title : h.titleEn).toLowerCase().includes(q) ||
        (locale === 'nl' ? h.excerpt : h.excerptEn).toLowerCase().includes(q) ||
        h.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [howtos, selectedCategory, searchQuery, locale]);

  const categoryLabel = (cat: string) => {
    const map: Record<string, { nl: string; en: string }> = {
      workflow: { nl: 'Workflow', en: 'Workflow' },
      automation: { nl: 'Automatisering', en: 'Automation' },
      llm: { nl: 'Taalmodellen', en: 'Language Models' },
      'dev-tools': { nl: 'Dev Tools', en: 'Dev Tools' },
      protocol: { nl: 'Protocol', en: 'Protocol' },
      'local-ai': { nl: 'Lokale AI', en: 'Local AI' },
    };
    return locale === 'nl' ? (map[cat]?.nl ?? cat) : (map[cat]?.en ?? cat);
  };

  return (
    <div>
      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={locale === 'nl' ? 'Zoek how-to guides...' : 'Search how-to guides...'}
          className="w-full rounded-xl border border-text-muted/15 bg-secondary py-3 pl-11 pr-4 text-sm text-text-main placeholder:text-text-muted/60 focus:border-accent/40 focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </div>

      {/* Category tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
            selectedCategory === 'all'
              ? 'border-accent bg-accent text-secondary'
              : 'border-text-muted/15 text-text-muted hover:border-accent/30 hover:text-text-main'
          }`}
        >
          {locale === 'nl' ? 'Alles' : 'All'}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              selectedCategory === cat
                ? 'border-accent bg-accent text-secondary'
                : 'border-text-muted/15 text-text-muted hover:border-accent/30 hover:text-text-main'
            }`}
          >
            {categoryLabel(cat)}
          </button>
        ))}
      </div>

      {/* Result count */}
      <p className="mb-6 text-sm text-text-muted">
        {filtered.length} {locale === 'nl' ? 'guide(s) gevonden' : 'guide(s) found'}
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-text-muted/10 bg-secondary p-8 text-center text-text-muted">
          {locale === 'nl' ? 'Geen guides gevonden.' : 'No guides found.'}
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((howto) => {
            const title = locale === 'nl' ? howto.title : howto.titleEn;
            const excerpt = locale === 'nl' ? howto.excerpt : howto.excerptEn;
            const diff = difficultyLabel[howto.difficulty];
            return (
              <Link
                key={howto.slug}
                href={`/${locale}/ai/howtos/${howto.slug}`}
                className="group flex flex-col rounded-2xl border border-text-muted/10 bg-secondary p-6 transition-colors hover:border-accent/30"
              >
                {/* Color accent bar */}
                <div
                  className="mb-4 h-1 w-12 rounded-full"
                  style={{ backgroundColor: howto.color }}
                  aria-hidden="true"
                />

                <h3 className="text-base font-semibold text-text-main group-hover:text-accent transition-colors">
                  {title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{excerpt}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {diff && (
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${diff.color}`}>
                      {locale === 'nl' ? diff.nl : diff.en}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-xs text-text-muted">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {howto.readingTime} {locale === 'nl' ? 'min' : 'min'}
                  </span>
                </div>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {howto.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 rounded-full border border-accent/10 bg-accent/5 px-2 py-0.5 text-xs text-accent"
                    >
                      <Tag className="h-2.5 w-2.5" aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-accent">
                  {locale === 'nl' ? 'Lees guide' : 'Read guide'}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
