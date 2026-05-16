import { test, expect } from '@playwright/test';

test('page title includes "Koen"', async ({ page }) => {
  await page.goto('/nl/');
  await expect(page).toHaveTitle(/Koen/i);
});

test('H1 contains "Koen Vorsters"', async ({ page }) => {
  await page.goto('/nl/');
  await expect(page.locator('h1').first()).toContainText('Koen Vorsters');
});

test('CTA link to projects section is visible', async ({ page }) => {
  await page.goto('/nl/');
  // Matches href containing "#projects" regardless of locale text
  await expect(page.locator('a[href*="#projects"]').first()).toBeVisible();
});

test('CTA link to contact section is visible', async ({ page }) => {
  await page.goto('/nl/');
  // Matches href containing "#contact" regardless of locale text
  await expect(page.locator('a[href*="#contact"]').first()).toBeVisible();
});

test('section#about exists in DOM', async ({ page }) => {
  await page.goto('/nl/');
  await expect(page.locator('section#about')).toBeAttached();
});

test('section#projects exists in DOM', async ({ page }) => {
  await page.goto('/nl/');
  const section = page.locator('section#projects');
  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeAttached();
});

test('section#contact exists in DOM', async ({ page }) => {
  await page.goto('/nl/');
  await expect(page.locator('section#contact')).toBeAttached();
});
