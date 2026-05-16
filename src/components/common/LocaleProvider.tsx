'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  defaultLocale,
  getSiteCopy,
  isLocale,
  localeCookieName,
  Locale,
  SiteCopy,
} from '@/content/siteCopy';
import { getLocalizedPath } from '@/lib/locale-routing';

interface LocaleContextValue {
  locale: Locale;
  copy: SiteCopy;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const defaultContext: LocaleContextValue = {
  locale: defaultLocale,
  copy: getSiteCopy(defaultLocale),
  setLocale: () => undefined,
  toggleLocale: () => undefined,
};

const LocaleContext = createContext<LocaleContextValue>(defaultContext);

interface LocaleProviderProps {
  initialLocale: Locale;
  children: React.ReactNode;
}

export function LocaleProvider({ initialLocale, children }: LocaleProviderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    setLocaleState(initialLocale);
  }, [initialLocale]);

  const persistLocale = (nextLocale: Locale) => {
    document.cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
  };

  const setLocale = useCallback((nextLocale: Locale) => {
    if (!isLocale(nextLocale) || nextLocale === locale) return;
    setLocaleState(nextLocale);
    persistLocale(nextLocale);
    const nextPath = getLocalizedPath(pathname, nextLocale);
    const query = searchParams.toString();
    router.replace(query ? `${nextPath}?${query}` : nextPath);
    router.refresh();
  }, [locale, pathname, router, searchParams]);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'nl' ? 'en' : 'nl');
  }, [locale, setLocale]);

  const value = useMemo(
    () => ({
      locale,
      copy: getSiteCopy(locale),
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}