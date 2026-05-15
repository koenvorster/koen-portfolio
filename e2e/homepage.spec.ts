import { test, expect } from '@playwright/test';

test('page title includes "Koen"', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Koen/i);
});

test('H1 contains "Koen Vorsters"', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1').first()).toContainText('Koen Vorsters');
});

test('"View Projects" link is visible', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /view projects/i }).first()).toBeVisible();
});

test('"Get in touch" link is visible', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /get in touch/i }).first()).toBeVisible();
});

test('section#about exists in DOM', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('section#about')).toBeAttached();
});

test('section#projects exists in DOM', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('section#projects');
  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeAttached();
});

test('section#contact exists in DOM', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('section#contact')).toBeAttached();
});
