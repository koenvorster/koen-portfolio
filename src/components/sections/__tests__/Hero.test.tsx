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
jest.mock('framer-motion', () => ({
  motion: new Proxy({}, {
    get: (_target, prop) =>
      ({ children, ...rest }: { children?: React.ReactNode; [key: string]: unknown }) =>
        React.createElement(prop as string, rest, children),
  }),
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('Hero section', () => {
  it('renders a single H1 containing the name', () => {
    renderWithProviders(<Hero />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Koen Vorsters');
  });

  it('renders the job title text', () => {
    renderWithProviders(<Hero />);
    expect(screen.getByText(/Developer · Engineer · Innovator/i)).toBeInTheDocument();
  });

  it('renders "View Projects" CTA link to /#projects', () => {
    renderWithProviders(<Hero />);
    const link = screen.getByRole('link', { name: /view projects/i });
    expect(link).toHaveAttribute('href', '/#projects');
  });

  it('renders "Get in touch" CTA link to /#contact', () => {
    renderWithProviders(<Hero />);
    const link = screen.getByRole('link', { name: /get in touch/i });
    expect(link).toHaveAttribute('href', '/#contact');
  });

  it('renders profile image with descriptive alt text', () => {
    renderWithProviders(<Hero />);
    const img = screen.getByAltText('Koen Vorsters');
    expect(img).toBeInTheDocument();
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<Hero />);
    await checkA11y(container);
  });
});
