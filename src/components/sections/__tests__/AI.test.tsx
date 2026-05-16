import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { AI } from '../AI';

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------
jest.mock('@/lib/locale', () => ({
  getServerLocale: jest.fn().mockResolvedValue('nl'),
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  ),
}));

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

jest.mock('@/components/ui/AiAgentStatus', () => ({
  AiAgentStatus: () => <div data-testid="ai-agent-status" />,
}));

jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('AI section', () => {
  it('renders the section with id="ai"', async () => {
    const component = await AI();
    const { container } = renderWithProviders(<>{component}</>);
    expect(container.querySelector('#ai')).toBeInTheDocument();
  });

  it('renders an h2 heading', async () => {
    const component = await AI();
    renderWithProviders(<>{component}</>);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('renders a link to the AI section', async () => {
    const component = await AI();
    renderWithProviders(<>{component}</>);
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
  });
});
