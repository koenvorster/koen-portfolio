import {
  getLocaleFromPathname,
  stripLocaleFromPathname,
  getPreferredLocale,
  getLocalizedPath,
  isPublicPath,
  getLanguageAlternates,
  getCookieUpdate,
} from '../locale-routing';

describe('getLocaleFromPathname', () => {
  it('returns "nl" for /nl/blog', () => {
    expect(getLocaleFromPathname('/nl/blog')).toBe('nl');
  });
  it('returns "en" for /en/about', () => {
    expect(getLocaleFromPathname('/en/about')).toBe('en');
  });
  it('returns null for /blog (no locale prefix)', () => {
    expect(getLocaleFromPathname('/blog')).toBeNull();
  });
  it('returns null for /unknown/path', () => {
    expect(getLocaleFromPathname('/unknown/path')).toBeNull();
  });
});

describe('stripLocaleFromPathname', () => {
  it('strips /nl prefix', () => {
    expect(stripLocaleFromPathname('/nl/blog')).toBe('/blog');
  });
  it('strips /en prefix', () => {
    expect(stripLocaleFromPathname('/en/about')).toBe('/about');
  });
  it('returns "/" when only locale segment is present', () => {
    expect(stripLocaleFromPathname('/nl')).toBe('/');
  });
  it('leaves path unchanged when no locale prefix', () => {
    expect(stripLocaleFromPathname('/blog')).toBe('/blog');
  });
});

describe('getPreferredLocale', () => {
  it('returns "nl" when cookie is "nl"', () => {
    expect(getPreferredLocale('nl')).toBe('nl');
  });
  it('returns "en" when cookie is "en"', () => {
    expect(getPreferredLocale('en')).toBe('en');
  });
  it('returns the default locale when cookie is null', () => {
    expect(getPreferredLocale(null)).toBe('nl');
  });
  it('returns the default locale when cookie is an invalid value', () => {
    expect(getPreferredLocale('fr')).toBe('nl');
  });
  it('returns the default locale when cookie is undefined', () => {
    expect(getPreferredLocale(undefined)).toBe('nl');
  });
});

describe('getLocalizedPath', () => {
  it('returns /nl for root path with nl locale', () => {
    expect(getLocalizedPath('/', 'nl')).toBe('/nl');
  });
  it('returns /en for root path with en locale', () => {
    expect(getLocalizedPath('/', 'en')).toBe('/en');
  });
  it('returns /nl/blog for /blog with nl locale', () => {
    expect(getLocalizedPath('/blog', 'nl')).toBe('/nl/blog');
  });
  it('strips existing locale before adding new one', () => {
    expect(getLocalizedPath('/en/blog', 'nl')).toBe('/nl/blog');
  });
});

describe('isPublicPath', () => {
  it('returns false for /_next paths', () => {
    expect(isPublicPath('/_next/static/file.js')).toBe(false);
  });
  it('returns false for /api paths', () => {
    expect(isPublicPath('/api/contact')).toBe(false);
  });
  it('returns false for /admin paths', () => {
    expect(isPublicPath('/admin/dashboard')).toBe(false);
  });
  it('returns false for /auth paths', () => {
    expect(isPublicPath('/auth/signin')).toBe(false);
  });
  it('returns false for paths with file extensions', () => {
    expect(isPublicPath('/favicon.ico')).toBe(false);
    expect(isPublicPath('/image.png')).toBe(false);
  });
  it('returns true for /blog', () => {
    expect(isPublicPath('/blog')).toBe(true);
  });
  it('returns true for /nl/projects', () => {
    expect(isPublicPath('/nl/projects')).toBe(true);
  });
});

describe('getLanguageAlternates', () => {
  it('returns an object with nl and en keys', () => {
    const result = getLanguageAlternates('/blog');
    expect(result).toHaveProperty('nl');
    expect(result).toHaveProperty('en');
  });
  it('returns correct localized paths', () => {
    const result = getLanguageAlternates('/blog');
    expect(result.nl).toBe('/nl/blog');
    expect(result.en).toBe('/en/blog');
  });
  it('handles root path correctly', () => {
    const result = getLanguageAlternates('/');
    expect(result.nl).toBe('/nl');
    expect(result.en).toBe('/en');
  });
});

describe('getCookieUpdate', () => {
  it('returns a set-cookie string with the locale', () => {
    const result = getCookieUpdate('nl');
    expect(result).toContain('locale=nl');
    expect(result).toContain('path=/');
  });
  it('works for en locale', () => {
    expect(getCookieUpdate('en')).toContain('locale=en');
  });
});
