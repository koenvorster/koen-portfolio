import { Locale, defaultLocale, isLocale, localeCookieName, supportedLocales } from '@/content/siteCopy';

export const localeHeaderName = 'x-locale';

export function getLocaleFromPathname(pathname: string): Locale | null {
  const [, firstSegment] = pathname.split('/');
  return isLocale(firstSegment) ? firstSegment : null;
}

export function stripLocaleFromPathname(pathname: string): string {
  const locale = getLocaleFromPathname(pathname);
  if (!locale) return pathname;

  const nextPath = pathname.slice(`/${locale}`.length);
  return nextPath.length > 0 ? nextPath : '/';
}

export function getPreferredLocale(cookieValue?: string | null): Locale {
  return isLocale(cookieValue) ? cookieValue : defaultLocale;
}

export function getLocalizedPath(pathname: string, locale: Locale): string {
  const normalizedPath = stripLocaleFromPathname(pathname);
  return normalizedPath === '/' ? `/${locale}` : `/${locale}${normalizedPath}`;
}

export function isPublicPath(pathname: string): boolean {
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/auth') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/robots.txt') ||
    pathname.startsWith('/sitemap.xml')
  ) {
    return false;
  }

  return !/\.[a-zA-Z0-9]+$/.test(pathname);
}

export function getLanguageAlternates(pathname: string): Record<Locale, string> {
  const strippedPath = stripLocaleFromPathname(pathname);

  return supportedLocales.reduce<Record<Locale, string>>((accumulator, locale) => {
    accumulator[locale] = getLocalizedPath(strippedPath, locale);
    return accumulator;
  }, {} as Record<Locale, string>);
}

export function getCookieUpdate(locale: Locale): string {
  return `${localeCookieName}=${locale}; path=/; max-age=31536000; samesite=lax`;
}