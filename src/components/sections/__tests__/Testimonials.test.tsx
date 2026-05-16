import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { Testimonials } from '../Testimonials';

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------
jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));
jest.mock('@/hooks/useReducedMotion', () => ({ useReducedMotion: () => false }));

jest.mock('@/lib/locale', () => ({
  getServerLocale: jest.fn().mockResolvedValue('nl'),
}));

jest.mock('@/content/testimonials', () => ({
  getLocalizedTestimonials: () => [
    { id: 't-1', name: 'Sofie Maes', role: 'Zaakvoerder', company: 'Maes & Partners', quote: 'Uitstekend resultaat.' },
    { id: 't-2', name: 'Thomas Verbeke', role: 'CTO', company: 'Industech BV', quote: 'Foutloze pipeline.' },
  ],
}));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('Testimonials section', () => {
  it('renders the section heading from siteCopy', async () => {
    const component = await Testimonials();
    renderWithProviders(<>{component}</>);
    expect(screen.getByRole('heading', { name: /wat klanten zeggen/i })).toBeInTheDocument();
  });

  it('renders the subtitle', async () => {
    const component = await Testimonials();
    renderWithProviders(<>{component}</>);
    expect(screen.getByText(/eerlijke feedback/i)).toBeInTheDocument();
  });

  it('renders all testimonial names via TestimonialsClient', async () => {
    const component = await Testimonials();
    renderWithProviders(<>{component}</>);
    expect(screen.getByText('Sofie Maes')).toBeInTheDocument();
    expect(screen.getByText('Thomas Verbeke')).toBeInTheDocument();
  });

  it('renders the section with id="testimonials"', async () => {
    const component = await Testimonials();
    const { container } = renderWithProviders(<>{component}</>);
    expect(container.querySelector('#testimonials')).toBeInTheDocument();
  });

  it('passes axe accessibility audit', async () => {
    const component = await Testimonials();
    const { container } = renderWithProviders(<>{component}</>);
    await checkA11y(container);
  });
});
