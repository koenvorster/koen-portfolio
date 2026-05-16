import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('homepage has 0 axe violations (full page scan) @a11y', async ({ page }) => {
  await page.goto('/nl/');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('blog listing has 0 axe violations @a11y', async ({ page }) => {
  await page.goto('/nl/blog');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('AI howtos page has 0 axe violations @a11y', async ({ page }) => {
  await page.goto('/nl/ai/howtos');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('AI overview page has 0 axe violations @a11y', async ({ page }) => {
  // /nl/projecten does not exist — projects live on homepage #projects section
  // Test the AI overview page instead
  await page.goto('/nl/ai');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('CV page has 0 axe violations @a11y', async ({ page }) => {
  await page.goto('/nl/cv');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
