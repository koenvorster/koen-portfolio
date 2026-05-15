import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { Footer } from '../Footer';

// ---------------------------------------------------------------------------
// Mock next/link — render as plain <a> tags
// ---------------------------------------------------------------------------
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

// ---------------------------------------------------------------------------
// Mock @/components/icons/BrandIcons — return simple SVGs
// ---------------------------------------------------------------------------
jest.mock('@/components/icons/BrandIcons', () => ({
  GithubIcon: ({ className }: { className?: string }) => (
    <svg aria-hidden="true" className={className} />
  ),
  LinkedinIcon: ({ className }: { className?: string }) => (
    <svg aria-hidden="true" className={className} />
  ),
  TwitterIcon: ({ className }: { className?: string }) => (
    <svg aria-hidden="true" className={className} />
  ),
}));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('Footer', () => {
  it('renders copyright notice with the current year', () => {
    renderWithProviders(<Footer />);
    const currentYear = new Date().getFullYear().toString();
    expect(
      screen.getByText(new RegExp(`©\\s*${currentYear}\\s*Koen Vorsters`)),
    ).toBeInTheDocument();
  });

  it('renders all 4 social media links (GitHub, LinkedIn, Twitter, Email)', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Twitter' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Email' })).toBeInTheDocument();
  });

  it('all social links carry target="_blank" and rel="noopener noreferrer"', () => {
    renderWithProviders(<Footer />);
    const socialLabels = ['GitHub', 'LinkedIn', 'Twitter', 'Email'];
    for (const label of socialLabels) {
      const link = screen.getByRole('link', { name: label });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('renders Privacy Policy link pointing to /privacy', () => {
    renderWithProviders(<Footer />);
    const link = screen.getByRole('link', { name: /privacy policy/i });
    expect(link).toHaveAttribute('href', '/privacy');
  });

  it('renders Terms of Service link pointing to /terms', () => {
    renderWithProviders(<Footer />);
    const link = screen.getByRole('link', { name: /terms of service/i });
    expect(link).toHaveAttribute('href', '/terms');
  });

  it('renders the brand logo link pointing to /', () => {
    renderWithProviders(<Footer />);
    // The brand link text "Koen Vorsters" is split across a text node + <span>
    // getByRole resolves the full accessible name, so this uniquely matches it
    const brandLink = screen.getByRole('link', { name: /koen\s+vorsters/i });
    expect(brandLink).toHaveAttribute('href', '/');
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<Footer />);
    await checkA11y(container);
  });
});
