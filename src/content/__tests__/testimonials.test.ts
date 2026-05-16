import { testimonials, getLocalizedTestimonials } from '../testimonials';

describe('testimonials content', () => {
  it('exports 3 testimonials', () => {
    expect(testimonials).toHaveLength(3);
  });

  it('every testimonial has required fields', () => {
    for (const t of testimonials) {
      expect(t.id).toBeTruthy();
      expect(t.name).toBeTruthy();
      expect(t.role).toBeTruthy();
      expect(t.company).toBeTruthy();
      expect(t.quote).toBeTruthy();
      expect(t.quoteEn).toBeTruthy();
    }
  });

  describe('getLocalizedTestimonials', () => {
    it('returns NL quotes for locale "nl"', () => {
      const result = getLocalizedTestimonials('nl');
      expect(result[0].quote).toBe(testimonials[0].quote);
    });

    it('returns EN quotes for locale "en"', () => {
      const result = getLocalizedTestimonials('en');
      expect(result[0].quote).toBe(testimonials[0].quoteEn);
    });

    it('strips quoteEn from returned objects', () => {
      const result = getLocalizedTestimonials('nl');
      expect(result[0]).not.toHaveProperty('quoteEn');
    });

    it('preserves id, name, role, company', () => {
      const result = getLocalizedTestimonials('nl');
      expect(result[0].id).toBe('testimonial-1');
      expect(result[0].name).toBe('Sofie Maes');
      expect(result[0].role).toBe('Zaakvoerder');
      expect(result[0].company).toBe('Maes & Partners');
    });

    it('returns same count as testimonials array', () => {
      expect(getLocalizedTestimonials('nl')).toHaveLength(testimonials.length);
      expect(getLocalizedTestimonials('en')).toHaveLength(testimonials.length);
    });
  });
});
