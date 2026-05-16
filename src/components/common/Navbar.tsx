'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, LogIn, LogOut, User } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSession, signIn, signOut } from 'next-auth/react';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { useLocale } from '@/components/common/LocaleProvider';
import { Locale } from '@/content/siteCopy';
import { getLocalizedPath } from '@/lib/locale-routing';
import { stripLocaleFromPathname } from '@/lib/locale-routing';

interface NavLink {
  href: string;
  label: string;
  section: string | null;
}

export const Navbar = () => {
  const pathname = usePathname();
  const normalizedPathname = stripLocaleFromPathname(pathname);
  const { data: session, status } = useSession();
  const { locale, copy, setLocale } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const navLinks: NavLink[] = [
    { href: getLocalizedPath('/', locale), label: copy.nav.home, section: null },
    { href: `${getLocalizedPath('/', locale)}#about`, label: copy.nav.about, section: 'about' },
    { href: getLocalizedPath('/ai', locale), label: copy.nav.ai, section: null },
    { href: `${getLocalizedPath('/', locale)}#projects`, label: copy.nav.projects, section: 'projects' },
    { href: getLocalizedPath('/blog', locale), label: copy.nav.blog, section: null },
    { href: getLocalizedPath('/cv', locale), label: copy.nav.cv, section: null },
    { href: `${getLocalizedPath('/', locale)}#contact`, label: copy.nav.contact, section: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (normalizedPathname !== '/') {
      setActiveSection(null);
      return;
    }
    const sectionIds = ['about', 'ai', 'projects', 'contact'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -40% 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [normalizedPathname]);

  const isActive = (link: NavLink) => {
    if (link.section === null && stripLocaleFromPathname(link.href) === '/') {
      return normalizedPathname === '/' && !activeSection;
    }
    if (link.section) return normalizedPathname === '/' && activeSection === link.section;
    return normalizedPathname.startsWith(stripLocaleFromPathname(link.href));
  };

  const renderLocaleButton = (targetLocale: Locale) => (
    <button
      type="button"
      onClick={() => setLocale(targetLocale)}
      className={cn(
        'rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
        locale === targetLocale
          ? 'bg-accent text-secondary'
          : 'text-text-muted hover:bg-text-main/5 hover:text-text-main'
      )}
      aria-pressed={locale === targetLocale}
    >
      {targetLocale.toUpperCase()}
    </button>
  );

  return (
    <nav
      className={cn(
        'fixed top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'bg-secondary/80 backdrop-blur-md border-b border-text-muted/10 py-4'
          : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={getLocalizedPath('/', locale)} className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-accent to-blue-600 p-2 rounded-xl group-hover:scale-105 transition-transform shadow-lg shadow-accent/20">
              <Code2 className="w-5 h-5 text-secondary" />
            </div>
            <span className="text-xl font-bold tracking-tight text-text-main group-hover:text-accent transition-colors">
              Koen<span className="text-accent"> Vorsters</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isActive(link)
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-muted hover:text-text-main hover:bg-text-main/5'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Auth & Theme Area */}
            <div className="flex items-center space-x-3 border-l border-text-muted/10 pl-4">
              <div className="flex items-center gap-1 rounded-lg border border-text-muted/10 p-1" aria-label={copy.nav.language}>
                {renderLocaleButton('nl')}
                {renderLocaleButton('en')}
              </div>
              <ThemeToggle ariaLabelDark={copy.nav.themeToDark} ariaLabelLight={copy.nav.themeToLight} />
              {status === 'loading' ? (
                <div className="w-8 h-8 rounded-full bg-text-main/5 animate-pulse" />
              ) : session ? (
                <div className="flex items-center space-x-3">
                  <Link
                    href="/admin/dashboard"
                    className={cn(
                      "flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                      pathname.startsWith('/admin') ? "bg-accent/10 text-accent" : "text-text-muted hover:text-text-main"
                    )}
                  >
                    <User className="w-4 h-4" />
                    <span className="hidden lg:inline">{copy.nav.admin}</span>
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="p-2 rounded-lg text-text-muted hover:text-red-500 hover:bg-red-500/5 transition-all"
                    title={copy.nav.signOutTitle}
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => signIn('github', { callbackUrl: '/admin/dashboard' })}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-text-main text-secondary text-sm font-bold hover:scale-105 transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{copy.nav.login}</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={mobileOpen}
              className="p-2 rounded-lg text-text-muted hover:text-text-main hover:bg-text-main/5 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary border-b border-text-muted/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block px-4 py-3 rounded-lg text-base font-medium transition-all',
                    isActive(link)
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-muted hover:text-text-main hover:bg-text-main/5'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              
              <div className="pt-4 mt-4 border-t border-text-muted/10">
                {session ? (
                  <div className="space-y-1">
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center space-x-2 px-4 py-3 rounded-lg text-base font-medium text-text-muted hover:text-text-main"
                    >
                      <User className="w-5 h-5" />
                      <span>{copy.nav.adminDashboard}</span>
                    </Link>
                    <button
                      onClick={() => signOut()}
                      className="flex items-center space-x-2 w-full px-4 py-3 rounded-lg text-base font-medium text-red-500 hover:bg-red-500/5 transition-all"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>{copy.nav.logout}</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => signIn('github', { callbackUrl: '/admin/dashboard' })}
                    className="flex items-center space-x-2 w-full px-4 py-3 rounded-lg bg-text-main text-secondary text-base font-bold"
                  >
                    <LogIn className="w-5 h-5" />
                    <span>{copy.nav.loginWithGithub}</span>
                  </button>
                )}

                <div className="pt-4 mt-4 flex items-center justify-between border-t border-text-muted/5">
                  <span className="text-sm font-medium text-text-muted">{copy.nav.theme}</span>
                  <ThemeToggle ariaLabelDark={copy.nav.themeToDark} ariaLabelLight={copy.nav.themeToLight} />
                </div>
                <div className="pt-4 mt-4 flex items-center justify-between border-t border-text-muted/5">
                  <span className="text-sm font-medium text-text-muted">{copy.nav.language}</span>
                  <div className="flex items-center gap-1 rounded-lg border border-text-muted/10 p-1">
                    {renderLocaleButton('nl')}
                    {renderLocaleButton('en')}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
