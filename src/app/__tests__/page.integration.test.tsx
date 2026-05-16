import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../page';
import { generateMetadata } from '../layout';

// Mock ESM-only packages used by layout
jest.mock('@vercel/analytics/next', () => ({
  Analytics: () => null,
}));
jest.mock('@/components/ui/ChatWidget', () => ({
  ChatWidget: () => null,
}));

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

jest.mock('@/components/sections/AI', () => ({
  AI: () => <section id="ai" data-testid="section-ai" />,
}));

jest.mock('@/components/sections/Contact', () => ({
  Contact: () => <section id="contact" data-testid="section-contact" />,
}));

jest.mock('@/components/sections/LatestPosts', () => ({
  LatestPosts: () => <section id="blog" data-testid="section-blog" />,
}));

jest.mock('@/components/sections/Testimonials', () => ({
  Testimonials: () => <section id="testimonials" data-testid="section-testimonials" />,
}));

// Mock getServerLocale used by generateMetadata
jest.mock('@/lib/locale', () => ({
  getServerLocale: jest.fn().mockResolvedValue('nl'),
}));

describe('Home page', () => {
  it('renders all section components', () => {
    render(<Home />);
    expect(screen.getByTestId('section-hero')).toBeInTheDocument();
    expect(screen.getByTestId('section-about')).toBeInTheDocument();
    expect(screen.getByTestId('section-ai')).toBeInTheDocument();
    expect(screen.getByTestId('section-projects')).toBeInTheDocument();
    expect(screen.getByTestId('section-testimonials')).toBeInTheDocument();
    expect(screen.getByTestId('section-blog')).toBeInTheDocument();
    expect(screen.getByTestId('section-contact')).toBeInTheDocument();
  });

  it('renders sections in correct order', () => {
    const { container } = render(<Home />);
    const sections = container.querySelectorAll('section');
    const ids = Array.from(sections).map((s) => (s as HTMLElement).id);
    expect(ids).toEqual(['hero', 'about', 'ai', 'projects', 'testimonials', 'blog', 'contact']);
  });

  it('wraps sections in a flex column container', () => {
    const { container } = render(<Home />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.classList.contains('flex')).toBe(true);
    expect(wrapper.classList.contains('flex-col')).toBe(true);
  });
});

describe('Layout metadata', () => {
  it('has a title containing "Koen Vorsters"', async () => {
    const metadata = await generateMetadata();
    const title =
      typeof metadata.title === 'string'
        ? metadata.title
        : (metadata.title as { default?: string })?.default ?? '';
    expect(title).toMatch(/Koen Vorsters/i);
  });

  it('has a meaningful description', async () => {
    const metadata = await generateMetadata();
    expect(typeof metadata.description).toBe('string');
    expect((metadata.description as string).length).toBeGreaterThan(10);
  });

  it('description mentions key expertise', async () => {
    const metadata = await generateMetadata();
    expect(metadata.description).toMatch(/engineer|developer|AI|full.stack/i);
  });
});
