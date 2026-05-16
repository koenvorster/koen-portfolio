import { getLocalizedTestimonials } from '@/content/testimonials';
import { getServerLocale } from '@/lib/locale';
import { getSiteCopy } from '@/content/siteCopy';
import { TestimonialsClient } from '@/components/sections/TestimonialsClient';

export async function Testimonials() {
  const locale = await getServerLocale();
  const copy = getSiteCopy(locale);
  const items = getLocalizedTestimonials(locale);

  return (
    <section
      id="testimonials"
      aria-label={copy.testimonials.title}
      className="py-3xl px-sm sm:px-md lg:px-lg bg-secondary-light dark:bg-secondary-dark"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-3xl">
          <h2 className="text-heading-1 md:text-display-sm font-bold text-text-primary-light dark:text-text-primary-dark mb-sm">
            {copy.testimonials.title}
          </h2>
          <div className="h-1 w-20 bg-accent-light dark:bg-accent-dark mx-auto rounded-full" />
          <p className="text-body text-text-secondary-light dark:text-text-secondary-dark mt-lg max-w-xl mx-auto">
            {copy.testimonials.subtitle}
          </p>
        </div>
        <TestimonialsClient items={items} />
      </div>
    </section>
  );
}
