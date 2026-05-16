import type { Metadata } from 'next';
import { Locale } from '@/content/siteCopy';
import { getAiPageContent } from '@/content/ai';
import { getLanguageAlternates, getLocalizedPath } from '@/lib/locale-routing';

export const siteUrl = 'https://koenvorsters.dev';

export function getAbsoluteUrl(pathname: string): string {
  return new URL(pathname, siteUrl).toString();
}

export function getAlternatesMetadata(pathname: string, locale: Locale): Metadata['alternates'] {
  const languageAlternates = getLanguageAlternates(pathname);

  return {
    canonical: getAbsoluteUrl(getLocalizedPath(pathname, locale)),
    languages: {
      'nl-BE': getAbsoluteUrl(languageAlternates.nl),
      'en-US': getAbsoluteUrl(languageAlternates.en),
      'x-default': getAbsoluteUrl(getLocalizedPath(pathname, 'nl')),
    },
  };
}

const rootMetadataByLocale: Record<Locale, Metadata> = {
  nl: {
    metadataBase: new URL(siteUrl),
    title: {
      default: 'Koen Vorsters | Developer, Engineer & Innovator',
      template: '%s | Koen Vorsters',
    },
    description:
      'Product Engineer gespecialiseerd in AI-agents, IoT-systemen en full-stack development. Ik bouw performante digitale oplossingen met Next.js, Python en moderne cloudinfrastructuur.',
    keywords: [
      'Koen Vorsters',
      'software engineer',
      'AI developer',
      'AI agents',
      'IoT',
      'Next.js',
      'TypeScript',
      'full-stack',
      'Belgie',
    ],
    authors: [{ name: 'Koen Vorsters', url: siteUrl }],
    creator: 'Koen Vorsters',
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: 'website',
      locale: 'nl_BE',
      url: siteUrl,
      siteName: 'Koen Vorsters Portfolio',
      title: 'Koen Vorsters | Developer, Engineer & Innovator',
      description:
        'Product Engineer gespecialiseerd in AI-agents, IoT-systemen en full-stack development.',
      images: [
        {
          url: '/og',
          width: 1200,
          height: 630,
          alt: 'Koen Vorsters Portfolio',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Koen Vorsters | Developer, Engineer & Innovator',
      description:
        'Product Engineer gespecialiseerd in AI-agents, IoT-systemen en full-stack development.',
      images: ['/og'],
    },
  },
  en: {
    metadataBase: new URL(siteUrl),
    title: {
      default: 'Koen Vorsters | Developer, Engineer & Innovator',
      template: '%s | Koen Vorsters',
    },
    description:
      'Product Engineer specialising in AI agents, IoT systems, and full-stack development. Building high-quality digital solutions with Next.js, Python, and modern cloud infrastructure.',
    keywords: [
      'Koen Vorsters',
      'software engineer',
      'AI developer',
      'AI agents',
      'IoT',
      'Next.js',
      'TypeScript',
      'full-stack',
      'Belgium',
    ],
    authors: [{ name: 'Koen Vorsters', url: siteUrl }],
    creator: 'Koen Vorsters',
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteUrl,
      siteName: 'Koen Vorsters Portfolio',
      title: 'Koen Vorsters | Developer, Engineer & Innovator',
      description:
        'Product Engineer specialising in AI agents, IoT systems, and full-stack development.',
      images: [
        {
          url: '/og',
          width: 1200,
          height: 630,
          alt: 'Koen Vorsters Portfolio',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Koen Vorsters | Developer, Engineer & Innovator',
      description:
        'Product Engineer specialising in AI agents, IoT systems, and full-stack development.',
      images: ['/og'],
    },
  },
};

export function getRootMetadata(locale: Locale): Metadata {
  return {
    ...rootMetadataByLocale[locale],
    alternates: getAlternatesMetadata('/', locale),
    openGraph: {
      ...rootMetadataByLocale[locale].openGraph,
      url: getAbsoluteUrl(getLocalizedPath('/', locale)),
    },
  };
}

export function getBlogMetadata(locale: Locale): Metadata {
  if (locale === 'nl') {
    return {
      title: 'Blog',
      description:
        'Artikels over AI-agents, IoT, full-stack architectuur en software-engineering, geschreven vanuit praktijkervaring.',
      openGraph: {
        title: 'Blog | Koen Vorsters',
        description:
          'Artikels over AI-agents, IoT, full-stack architectuur en software-engineering.',
        type: 'website',
        locale: 'nl_BE',
        url: getAbsoluteUrl(getLocalizedPath('/blog', locale)),
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Blog | Koen Vorsters',
        description:
          'Artikels over AI-agents, IoT, full-stack architectuur en software-engineering.',
      },
      alternates: getAlternatesMetadata('/blog', locale),
    };
  }

  return {
    title: 'Blog',
    description:
      'Articles about AI agents, IoT, full-stack architecture, and software engineering, written from hands-on project experience.',
    openGraph: {
      title: 'Blog | Koen Vorsters',
      description:
        'Articles about AI agents, IoT, full-stack architecture, and software engineering.',
      type: 'website',
      locale: 'en_US',
      url: getAbsoluteUrl(getLocalizedPath('/blog', locale)),
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Blog | Koen Vorsters',
      description:
        'Articles about AI agents, IoT, full-stack architecture, and software engineering.',
    },
    alternates: getAlternatesMetadata('/blog', locale),
  };
}

export function getAiMetadata(locale: Locale): Metadata {
  const aiPageContent = getAiPageContent(locale);

  return {
    title: locale === 'nl' ? 'AI' : 'AI',
    description: aiPageContent.summary,
    alternates: getAlternatesMetadata('/ai', locale),
    openGraph: {
      title: `${aiPageContent.title} | Koen Vorsters`,
      description: aiPageContent.summary,
      type: 'website',
      locale: locale === 'nl' ? 'nl_BE' : 'en_US',
      url: getAbsoluteUrl(getLocalizedPath('/ai', locale)),
      images: [
        {
          url: aiPageContent.showcaseImage,
          width: 1200,
          height: 630,
          alt: aiPageContent.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${aiPageContent.title} | Koen Vorsters`,
      description: aiPageContent.summary,
      images: [aiPageContent.showcaseImage],
    },
  };
}

export function getPersonJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Koen Vorsters',
    url: siteUrl,
    sameAs: [
      'https://github.com/koenvorsters',
      'https://linkedin.com/in/koenvorsters',
    ],
    jobTitle: 'Product Engineer',
    description:
      locale === 'nl'
        ? 'Product Engineer gespecialiseerd in AI-agents, IoT-systemen en full-stack development.'
        : 'Product Engineer specialising in AI agents, IoT systems, and full-stack development.',
    inLanguage: locale === 'nl' ? 'nl-BE' : 'en-US',
    knowsAbout: ['AI Agents', 'IoT', 'Next.js', 'Python', 'TypeScript'],
    address: { '@type': 'PostalAddress', addressCountry: 'BE' },
  };
}