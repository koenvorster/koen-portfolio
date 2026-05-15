import Link from 'next/link';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 — Pagina niet gevonden | Koen Vorsters',
};

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 bg-secondary overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-lg">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 text-accent mb-8">
          <AlertCircle className="w-8 h-8" />
        </div>

        <p className="text-8xl font-black text-accent mb-4 tracking-tight">404</p>

        <h1 className="text-2xl font-bold text-text-main mb-4">
          Pagina niet gevonden
        </h1>
        <p className="text-text-muted mb-10 leading-relaxed">
          Deze pagina bestaat niet of is verwijderd.
          Ga terug naar de homepage om verder te navigeren.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-text-main text-secondary font-bold hover:scale-105 transition-all shadow-xl shadow-text-main/10"
          >
            <ArrowLeft className="w-4 h-4" />
            Terug naar home
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-text-muted/20 text-text-muted hover:text-text-main hover:border-accent/30 font-medium transition-all"
          >
            Bekijk de blog
          </Link>
        </div>
      </div>
    </main>
  );
}
