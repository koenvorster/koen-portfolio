import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { Hero } from '../Hero';

// Mock Next.js Link
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

// Mock Next.js Image
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  ),
}));

// Mock framer-motion — no animations in tests
jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

describe('Hero section', () => {
  it('renders a single H1 containing the name', () => {
    renderWithProviders(<Hero />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Koen Vorsters');
  });

  it('renders the job title text', () => {
    renderWithProviders(<Hero />);
    expect(screen.getByText(/AI Builder/i)).toBeInTheDocument();
  });

  it('renders primary CTA link to /nl#projects', () => {
    renderWithProviders(<Hero />);
    const link = screen.getByRole('link', { name: /bekijk projecten/i });
    expect(link).toHaveAttribute('href', '/nl#projects');
  });

  it('renders secondary CTA link to /nl#contact', () => {
    renderWithProviders(<Hero />);
    const link = screen.getByRole('link', { name: /neem contact op/i });
    expect(link).toHaveAttribute('href', '/nl#contact');
  });

  it('renders profile image with descriptive alt text', () => {
    renderWithProviders(<Hero />);
    const img = screen.getByAltText('Koen Vorsters');
    expect(img).toBeInTheDocument();
  });

  it('renders the portfolio showcase image in the hero', () => {
    renderWithProviders(<Hero />);
    const img = screen.getByAltText(/koen vorsters — ai builder/i);
    expect(img).toBeInTheDocument();
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<Hero />);
    await checkA11y(container);
  });
});
