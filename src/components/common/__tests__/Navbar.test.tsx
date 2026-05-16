import React from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { Navbar } from '../Navbar';

// Mock Next.js navigation
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/'),
}));

// Mock next-auth
jest.mock('next-auth/react', () => ({
  useSession: jest.fn(() => ({ data: null, status: 'unauthenticated' })),
  signIn: jest.fn(),
  signOut: jest.fn(),
}));

// Mock Next.js Link
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

// Mock framer-motion
jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

// Mock ThemeToggle — isolate from hydration concerns
jest.mock('@/components/common/ThemeToggle', () => ({
  ThemeToggle: () => <button aria-label="Toggle Theme">🌙</button>,
}));

const { useSession } = jest.requireMock('next-auth/react') as {
  useSession: jest.Mock;
};

describe('Navbar — unauthenticated', () => {
  beforeEach(() => {
    useSession.mockReturnValue({ data: null, status: 'unauthenticated' });
  });

  it('renders the brand logo with "Koen Vorsters"', () => {
    renderWithProviders(<Navbar />);
    expect(screen.getByText('Vorsters')).toBeInTheDocument();
  });

  it('renders all desktop nav links', () => {
    renderWithProviders(<Navbar />);
    expect(screen.getAllByRole('link', { name: /home/i })[0]).toHaveAttribute('href', '/nl');
    expect(screen.getAllByRole('link', { name: /over/i })[0]).toHaveAttribute('href', '/nl#about');
    expect(screen.getAllByRole('link', { name: /^ai$/i })[0]).toHaveAttribute('href', '/nl/ai');
    expect(screen.getAllByRole('link', { name: /projecten/i })[0]).toHaveAttribute('href', '/nl#projects');
    expect(screen.getAllByRole('link', { name: /blog/i })[0]).toHaveAttribute('href', '/nl/blog');
    expect(screen.getByRole('button', { name: 'NL' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('renders Login button when not authenticated', () => {
    renderWithProviders(<Navbar />);
    expect(screen.getAllByRole('button', { name: /login/i })[0]).toBeInTheDocument();
  });

  it('opens mobile menu when hamburger button is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Navbar />);
    const menuBtn = screen.getByRole('button', { name: /open menu/i });
    await user.click(menuBtn);
    // Mobile nav links should now be visible (multiple Home links in DOM)
    expect(screen.getAllByRole('link', { name: /home/i }).length).toBeGreaterThan(1);
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<Navbar />);
    await checkA11y(container);
  });
});

describe('Navbar — authenticated', () => {
  beforeEach(() => {
    useSession.mockReturnValue({
      data: { user: { name: 'Koen', email: 'koen@example.com' }, expires: '2099-01-01' },
      status: 'authenticated',
    });
  });

  it('shows Admin link when session active', () => {
    renderWithProviders(<Navbar />);
    expect(screen.getAllByRole('link', { name: /admin/i })[0]).toHaveAttribute('href', '/admin/dashboard');
  });

  it('shows Sign Out button when session active', () => {
    renderWithProviders(<Navbar />);
    expect(screen.getByTitle('Uitloggen')).toBeInTheDocument();
  });
});

describe('Navbar — loading state', () => {
  it('shows loading skeleton when auth status is loading', () => {
    useSession.mockReturnValue({ data: null, status: 'loading' });
    const { container } = renderWithProviders(<Navbar />);
    const pulse = container.querySelector('.animate-pulse');
    expect(pulse).toBeInTheDocument();
  });
});
