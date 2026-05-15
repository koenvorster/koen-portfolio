/**
 * Page integration tests — validates homepage composition and metadata.
 * Child components are mocked so this test focuses on the page structure,
 * not individual component internals (those are covered in their own unit tests).
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../page';
import { metadata } from '../layout';

// Mock all section components — integration test validates composition, not internals
jest.mock('@/components/sections/Hero', () => ({
  Hero: () => <section id="hero" data-testid="section-hero"><h1>Koen Vorsters</h1></section>,
}));

jest.mock('@/components/sections/AboutAndSkills', () => ({
  AboutAndSkills: () => <section id="about" data-testid="section-about" />,
}));

jest.mock('@/components/sections/Projects', () => ({
  Projects: () => <section id="projects" data-testid="section-projects" />,
}));

jest.mock('@/components/sections/Contact', () => ({
  Contact: () => <section id="contact" data-testid="section-contact" />,
}));

describe('Home page', () => {
  it('renders all four section components', () => {
    render(<Home />);
    expect(screen.getByTestId('section-hero')).toBeInTheDocument();
    expect(screen.getByTestId('section-about')).toBeInTheDocument();
    expect(screen.getByTestId('section-projects')).toBeInTheDocument();
    expect(screen.getByTestId('section-contact')).toBeInTheDocument();
  });

  it('renders sections in correct order', () => {
    const { container } = render(<Home />);
    const sections = container.querySelectorAll('section');
    const ids = Array.from(sections).map((s) => (s as HTMLElement).id);
    expect(ids).toEqual(['hero', 'about', 'projects', 'contact']);
  });

  it('wraps sections in a flex column container', () => {
    const { container } = render(<Home />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.classList.contains('flex')).toBe(true);
    expect(wrapper.classList.contains('flex-col')).toBe(true);
  });
});

describe('Layout metadata', () => {
  it('has a title containing "Koen Vorsters"', () => {
    const title =
      typeof metadata.title === 'string'
        ? metadata.title
        : (metadata.title as { default?: string })?.default ?? '';
    expect(title).toMatch(/Koen Vorsters/i);
  });

  it('has a meaningful description', () => {
    expect(typeof metadata.description).toBe('string');
    expect((metadata.description as string).length).toBeGreaterThan(10);
  });

  it('description mentions key expertise', () => {
    expect(metadata.description).toMatch(/engineer|developer|AI|full.stack/i);
  });
});
