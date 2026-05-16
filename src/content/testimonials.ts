import { Locale } from '@/content/siteCopy';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  quoteEn: string;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    name: 'Sofie Maes',
    role: 'Zaakvoerder',
    company: 'Maes & Partners',
    quote:
      'Koen heeft ons voorzien van een AI-workflow die onze administratie met 60% heeft versneld. Geen hype, gewoon concrete resultaten die direct bruikbaar waren in ons team.',
    quoteEn:
      'Koen set us up with an AI workflow that sped up our administration by 60%. No hype, just concrete results that were immediately usable by our team.',
  },
  {
    id: 'testimonial-2',
    name: 'Thomas Verbeke',
    role: 'CTO',
    company: 'Industech BV',
    quote:
      'De IoT-datapipeline die Koen bouwde voor onze productielijn werkt na meer dan 18 maanden nog steeds foutloos. Uitstekende technische documentatie en duidelijke communicatie doorheen het project.',
    quoteEn:
      'The IoT data pipeline Koen built for our production line has been running flawlessly for over 18 months. Excellent technical documentation and clear communication throughout the project.',
  },
  {
    id: 'testimonial-3',
    name: 'An Janssen',
    role: 'Product Owner',
    company: 'StartupLab Gent',
    quote:
      'Wat mij onderscheidt bij Koen is dat hij technische complexiteit omzet in begrijpbare keuzes. Hij ziet het grotere plaatje én de details. Een zeldzame combinatie.',
    quoteEn:
      "What sets Koen apart is how he translates technical complexity into understandable decisions. He sees the big picture and the details. A rare combination.",
  },
];

export function getLocalizedTestimonials(locale: Locale): Array<Omit<Testimonial, 'quote' | 'quoteEn'> & { quote: string }> {
  return testimonials.map(({ quoteEn, quote, ...rest }) => ({
    ...rest,
    quote: locale === 'en' ? quoteEn : quote,
  }));
}
