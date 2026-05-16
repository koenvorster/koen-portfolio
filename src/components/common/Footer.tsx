'use client';

import Link from 'next/link';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '@/components/icons/BrandIcons';
import { Mail } from 'lucide-react';
import { useLocale } from '@/components/common/LocaleProvider';
import { getLocalizedPath } from '@/lib/locale-routing';

const socialLinks = [
  { href: 'https://github.com/koenvorsters', icon: GithubIcon, label: 'GitHub' },
  { href: 'https://linkedin.com/in/koenvorsters', icon: LinkedinIcon, label: 'LinkedIn' },
  { href: 'https://x.com/koenvorsters', icon: TwitterIcon, label: 'Twitter' },
  { href: 'mailto:koen@vorsters.dev', icon: Mail, label: 'Email' },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { copy, locale } = useLocale();

  const footerLinks = [
    { href: getLocalizedPath('/', locale), label: copy.nav.home },
    { href: `${getLocalizedPath('/', locale)}#about`, label: copy.nav.about },
    { href: getLocalizedPath('/blog', locale), label: copy.nav.blog },
    { href: getLocalizedPath('/cv', locale), label: copy.nav.cv },
    { href: `${getLocalizedPath('/', locale)}#projects`, label: copy.nav.projects },
    { href: `${getLocalizedPath('/', locale)}#contact`, label: copy.nav.contact },
  ];

  return (
    <footer className="bg-secondary border-t border-text-muted/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Logo & Info */}
          <div className="text-center md:text-left">
            <Link href={getLocalizedPath('/', locale)} className="text-xl font-bold tracking-tight text-text-main">
              Koen<span className="text-accent"> Vorsters</span>
            </Link>
            <p className="mt-4 text-sm text-text-muted max-w-xs mx-auto md:mx-0">
              {copy.footer.summary}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-text-muted hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Socials */}
          <div className="flex justify-center md:justify-end space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-text-main/5 text-text-muted hover:text-accent hover:bg-accent/5 transition-all"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-text-muted/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-muted">
            © {currentYear} Koen Vorsters. {copy.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-xs text-text-muted hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-text-muted hover:text-accent transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
