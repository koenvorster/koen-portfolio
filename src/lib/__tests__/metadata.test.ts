import { siteUrl, getAbsoluteUrl, getAlternatesMetadata } from '../metadata';

describe('siteUrl', () => {
  it('is the production domain', () => {
    expect(siteUrl).toBe('https://koenvorsters.dev');
  });
});

describe('getAbsoluteUrl', () => {
  it('prepends the site URL to a relative path', () => {
    expect(getAbsoluteUrl('/blog')).toBe('https://koenvorsters.dev/blog');
  });

  it('handles the root path', () => {
    expect(getAbsoluteUrl('/')).toBe('https://koenvorsters.dev/');
  });

  it('handles nested paths', () => {
    expect(getAbsoluteUrl('/projects/ai-portfolio')).toBe(
      'https://koenvorsters.dev/projects/ai-portfolio'
    );
  });
});

describe('getAlternatesMetadata', () => {
  it('returns a canonical URL for the given locale', () => {
    const result = getAlternatesMetadata('/blog', 'nl');
    expect(result?.canonical).toBe('https://koenvorsters.dev/nl/blog');
  });

  it('includes nl-BE and en-US in languages', () => {
    const result = getAlternatesMetadata('/blog', 'nl');
    expect(result?.languages).toMatchObject({
      'nl-BE': 'https://koenvorsters.dev/nl/blog',
      'en-US': 'https://koenvorsters.dev/en/blog',
    });
  });

  it('includes x-default pointing to nl version', () => {
    const result = getAlternatesMetadata('/blog', 'en');
    const langs = result?.languages as Record<string, string>;
    expect(langs['x-default']).toBe('https://koenvorsters.dev/nl/blog');
  });

  it('works for root path', () => {
    const result = getAlternatesMetadata('/', 'nl');
    expect(result?.canonical).toBe('https://koenvorsters.dev/nl');
  });
});
