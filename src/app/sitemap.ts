import { MetadataRoute } from 'next';
import { supportedLocales } from '@/content/siteCopy';
import { getAbsoluteUrl } from '@/lib/metadata';
import { getLanguageAlternates, getLocalizedPath } from '@/lib/locale-routing';
import { getAllMdxPosts, MdxPost } from '@/content/blog';
import { projects } from '@/content/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const localizedStaticRoutes = ['/', '/ai', '/blog', '/cv'].flatMap((pathname) =>
    supportedLocales.map((locale) => ({
      url: getAbsoluteUrl(getLocalizedPath(pathname, locale)),
      lastModified,
      changeFrequency: pathname === '/' ? 'weekly' as const : 'monthly' as const,
      priority: pathname === '/' ? (locale === 'nl' ? 1.0 : 0.9) : 0.8,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(getLanguageAlternates(pathname)).map(([language, href]) => [language, getAbsoluteUrl(href)])
        ),
      },
    }))
  );

  const projectEntries: MetadataRoute.Sitemap = projects.flatMap((project) =>
    supportedLocales.map((locale) => ({
      url: getAbsoluteUrl(getLocalizedPath(`/projects/${project.id}`, locale)),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(getLanguageAlternates(`/projects/${project.id}`)).map(([language, href]) => [language, getAbsoluteUrl(href)])
        ),
      },
    }))
  );

  let blogEntries: MetadataRoute.Sitemap = [];
  
  try {
    const posts = getAllMdxPosts();
    blogEntries = posts.flatMap((post: MdxPost) =>
      supportedLocales.map((locale) => ({
        url: getAbsoluteUrl(getLocalizedPath(`/blog/${post.slug}`, locale)),
        lastModified: new Date(post.date),
        changeFrequency: 'monthly' as const,
        priority: post.featured ? 0.8 : 0.6,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(getLanguageAlternates(`/blog/${post.slug}`)).map(([language, href]) => [language, getAbsoluteUrl(href)])
          ),
        },
      }))
    );
  } catch {
    // Blog posts may not exist during initial setup - continue without them
  }

  return [...localizedStaticRoutes, ...projectEntries, ...blogEntries];
}
