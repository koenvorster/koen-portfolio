import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { TestimonialsClient } from '../TestimonialsClient';

jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));
jest.mock('@/hooks/useReducedMotion', () => ({
  useReducedMotion: () => false,
}));

const items = [
  {
    id: 'testimonial-1',
    name: 'Sofie Maes',
    role: 'Zaakvoerder',
    company: 'Maes & Partners',
    quote: 'Koen heeft ons voorzien van een AI-workflow die onze administratie met 60% heeft versneld.',
  },
  {
    id: 'testimonial-2',
    name: 'Thomas Verbeke',
    role: 'CTO',
    company: 'Industech BV',
    quote: 'De IoT-datapipeline werkt na meer dan 18 maanden nog steeds foutloos.',
  },
];

describe('TestimonialsClient', () => {
  it('renders all testimonial quotes', () => {
    renderWithProviders(<TestimonialsClient items={items} />);
    expect(screen.getByText(/AI-workflow/i)).toBeInTheDocument();
    expect(screen.getByText(/IoT-datapipeline/i)).toBeInTheDocument();
  });

  it('renders all testimonial names', () => {
    renderWithProviders(<TestimonialsClient items={items} />);
    expect(screen.getByText('Sofie Maes')).toBeInTheDocument();
    expect(screen.getByText('Thomas Verbeke')).toBeInTheDocument();
  });

  it('renders role and company for each testimonial', () => {
    renderWithProviders(<TestimonialsClient items={items} />);
    expect(screen.getByText('Zaakvoerder · Maes & Partners')).toBeInTheDocument();
    expect(screen.getByText('CTO · Industech BV')).toBeInTheDocument();
  });

  it('renders the correct number of blockquotes', () => {
    const { container } = renderWithProviders(<TestimonialsClient items={items} />);
    expect(container.querySelectorAll('blockquote')).toHaveLength(2);
  });

  it('renders nothing for an empty items array', () => {
    const { container } = renderWithProviders(<TestimonialsClient items={[]} />);
    expect(container.querySelectorAll('blockquote')).toHaveLength(0);
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<TestimonialsClient items={items} />);
    await checkA11y(container);
  });
});
