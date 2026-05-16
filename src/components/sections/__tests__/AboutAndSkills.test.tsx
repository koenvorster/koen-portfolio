import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { AboutAndSkills } from '../AboutAndSkills';
import { skills } from '@/content/skills';

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...props} />
  ),
}));

// ---------------------------------------------------------------------------
// Mock framer-motion — replace animated wrappers with plain HTML elements
// ---------------------------------------------------------------------------
jest.mock('framer-motion', () => require('@/tests/mocks/framer-motion'));

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('AboutAndSkills section', () => {
  it('renders "Over mij" heading', () => {
    renderWithProviders(<AboutAndSkills />);
    expect(
      screen.getByRole('heading', { name: /over mij/i }),
    ).toBeInTheDocument();
  });

  it('renders "Technische expertise" heading', () => {
    renderWithProviders(<AboutAndSkills />);
    expect(
      screen.getByRole('heading', { name: /technische expertise/i }),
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

  it('renders the about showcase image', () => {
    renderWithProviders(<AboutAndSkills />);
    expect(
      screen.getByAltText(/koen vorsters workspace en ontwerpomgeving/i),
    ).toBeInTheDocument();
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
