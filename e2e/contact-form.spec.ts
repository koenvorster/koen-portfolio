import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#contact');
  // Scroll contact section into view
  await page.locator('section#contact').scrollIntoViewIfNeeded();
});

test('all 4 form fields are visible', async ({ page }) => {
  const form = page.locator('section#contact form, form').first();
  await expect(form.locator('input[name="name"], input[placeholder*="name" i]').first()).toBeVisible();
  await expect(form.locator('input[name="email"], input[type="email"]').first()).toBeVisible();
  await expect(form.locator('input[name="subject"], input[placeholder*="subject" i]').first()).toBeVisible();
  await expect(form.locator('textarea').first()).toBeVisible();
});

test('submitting empty form shows validation error', async ({ page }) => {
  const submitButton = page
    .locator('section#contact form button[type="submit"], form button[type="submit"]')
    .first();
  await submitButton.click();

  // Expect at least one validation error or required field indicator
  const errorIndicator = page
    .locator('[aria-invalid="true"], .error, [role="alert"], input:invalid')
    .first();
  await expect(errorIndicator).toBeAttached();
});

test('filling all fields and submitting shows success or error state', async ({ page }) => {
  // Mock the API to avoid real network calls in CI
  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Message sent successfully' }),
    });
  });

  const form = page.locator('section#contact form, form').first();

  await form.locator('input[name="name"], input[placeholder*="name" i]').first().fill('Jane Doe');
  await form.locator('input[name="email"], input[type="email"]').first().fill('jane@example.com');
  await form.locator('input[name="subject"], input[placeholder*="subject" i]').first().fill('Hello');
  await form.locator('textarea').first().fill('This is a test message for the portfolio.');

  await form.locator('button[type="submit"]').first().click();

  // Expect success message or any visible state change after submission
  const feedbackLocator = page.locator(
    '[role="alert"], .success, .error, [data-testid*="success"], [data-testid*="error"]'
  );
  await expect(feedbackLocator.first()).toBeVisible({ timeout: 5000 });
});

test('submitting a 1-character name shows validation error', async ({ page }) => {
  const form = page.locator('section#contact form, form').first();

  await form.locator('input[name="name"], input[placeholder*="name" i]').first().fill('A');
  await form.locator('input[name="email"], input[type="email"]').first().fill('test@example.com');
  await form.locator('input[name="subject"], input[placeholder*="subject" i]').first().fill('Subject');
  await form.locator('textarea').first().fill('Some message content here.');

  await form.locator('button[type="submit"]').first().click();

  const errorLocator = page.locator(
    '[aria-invalid="true"], .error, [role="alert"], [data-testid*="error"]'
  ).first();
  await expect(errorLocator).toBeAttached();
});
