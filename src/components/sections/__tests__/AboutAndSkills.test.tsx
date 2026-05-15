import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { AboutAndSkills } from '../AboutAndSkills';
import { skills } from '@/content/skills';

// ---------------------------------------------------------------------------
// Mock framer-motion — replace animated wrappers with plain HTML elements
// ---------------------------------------------------------------------------
jest.mock('framer-motion', () => ({
  motion: new Proxy({}, {
    get: (_target, prop) =>
      ({ children, ...rest }: { children?: React.ReactNode; [key: string]: unknown }) =>
        React.createElement(prop as string, rest, children),
  }),
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('AboutAndSkills section', () => {
  it('renders "About Me" heading', () => {
    renderWithProviders(<AboutAndSkills />);
    expect(
      screen.getByRole('heading', { name: /about me/i }),
    ).toBeInTheDocument();
  });

  it('renders "Technical Expertise" heading', () => {
    renderWithProviders(<AboutAndSkills />);
    expect(
      screen.getByRole('heading', { name: /technical expertise/i }),
    ).toBeInTheDocument();
  });

  it('renders all 4 category headings', () => {
    renderWithProviders(<AboutAndSkills />);
    expect(screen.getByRole('heading', { name: /^frontend$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^backend$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^ai & iot$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^tools & devops$/i })).toBeInTheDocument();
  });

  it('renders at least one skill name from the content data', () => {
    renderWithProviders(<AboutAndSkills />);
    // Verify every skill has a visible label — spot-check the first one
    const firstSkill = skills[0];
    expect(screen.getByText(firstSkill.name)).toBeInTheDocument();
  });

  it('renders all skills from the content data', () => {
    renderWithProviders(<AboutAndSkills />);
    for (const skill of skills) {
      expect(screen.getByText(skill.name)).toBeInTheDocument();
    }
  });

  it('wraps everything in a <section> with id="about"', () => {
    const { container } = renderWithProviders(<AboutAndSkills />);
    const section = container.querySelector('section#about');
    expect(section).toBeInTheDocument();
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<AboutAndSkills />);
    await checkA11y(container);
  });
});
