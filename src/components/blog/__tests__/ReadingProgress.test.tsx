'use client';
import React from 'react';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/tests/render-helpers';
import { checkA11y } from '@/tests/a11y-helpers';
import { ReadingProgress } from '../ReadingProgress';

// ---------------------------------------------------------------------------
// DOM property mocks
// ---------------------------------------------------------------------------
beforeEach(() => {
  Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    value: 1000,
    writable: true,
    configurable: true,
  });
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('ReadingProgress', () => {
  it('renders a progress bar role element', () => {
    renderWithProviders(<ReadingProgress />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('has correct aria-valuemin and aria-valuemax attributes', () => {
    renderWithProviders(<ReadingProgress />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('initial width of the fill is 0%', () => {
    const { container } = renderWithProviders(<ReadingProgress />);
    // The inner div (aria-hidden fill) should start at 0%
    const fill = container.querySelector('[aria-hidden="true"]') as HTMLElement;
    expect(fill).toBeTruthy();
    expect(fill.style.width).toBe('0%');
  });

  it('passes axe accessibility audit', async () => {
    const { container } = renderWithProviders(<ReadingProgress />);
    await checkA11y(container);
  });
});
