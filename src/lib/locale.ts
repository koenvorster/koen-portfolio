'use server';

import { cookies, headers } from 'next/headers';
import {
  getSiteCopy,
  isLocale,
  Locale,
} from '@/content/siteCopy';
import { getPreferredLocale, localeHeaderName } from '@/lib/locale-routing';

export async function getServerLocale(): Promise<Locale> {
  const headerStore = await headers();
  const headerLocale = headerStore.get(localeHeaderName);
  if (isLocale(headerLocale)) return headerLocale;

  const cookieStore = await cookies();
  const value = cookieStore.get('locale')?.value;

  return getPreferredLocale(value);
}

export async function getServerCopy() {
  const locale = await getServerLocale();
  return getSiteCopy(locale);
}