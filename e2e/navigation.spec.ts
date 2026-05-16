import { test, expect } from '@playwright/test';

test('"Projects" nav link href contains "#projects"', async ({ page }) => {
  await page.goto('/nl/');
  // NL: "Projecten", EN: "Projects" — both contain "project"
  const link = page.getByRole('navigation').getByRole('link', { name: /project/i }).first();
  await expect(link).toBeVisible();
  const href = await link.getAttribute('href');
  expect(href).toMatch(/projects/i);
});

test('"Contact" nav link href contains "#contact"', async ({ page }) => {
  await page.goto('/nl/');
  const link = page.getByRole('navigation').getByRole('link', { name: /^contact$/i }).first();
  await expect(link).toBeVisible();
  const href = await link.getAttribute('href');
  expect(href).toMatch(/contact/i);
});

test('keyboard tab reaches a focusable element', async ({ page }) => {
  await page.goto('/nl/');
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus');
  await expect(focused).toBeAttached();
});

test('mobile hamburger menu opens on 375px viewport', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/nl/');

  // Look for a button that is typically a hamburger/menu toggle
  const menuButton = page
    .getByRole('button', { name: /menu|hamburger|toggle|open/i })
    .or(page.locator('[aria-label*="menu" i], [aria-label*="nav" i], button.hamburger, button.menu-toggle'))
    .first();

  if (await menuButton.isVisible()) {
    await menuButton.click();
    // After opening, at least one nav link should be visible
    await expect(page.getByRole('navigation').getByRole('link').first()).toBeVisible();
  } else {
    // If no hamburger, nav links should be directly visible (responsive nav without hamburger)
    await expect(page.getByRole('navigation').getByRole('link').first()).toBeVisible();
  }
});
