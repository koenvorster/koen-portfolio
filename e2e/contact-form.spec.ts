import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/nl/#contact');
  // Scroll contact section into view
  await page.locator('section#contact').scrollIntoViewIfNeeded();
});

test('all 4 form fields are visible', async ({ page }) => {
  const form = page.locator('section#contact form').first();
  await expect(form.locator('#contact-name, input[name="name"]').first()).toBeVisible();
  await expect(form.locator('#contact-email, input[type="email"]').first()).toBeVisible();
  await expect(form.locator('#contact-subject, input[name="subject"]').first()).toBeVisible();
  await expect(form.locator('textarea').first()).toBeVisible();
});

test('submitting empty form shows validation error', async ({ page }) => {
  const submitButton = page
    .locator('section#contact form button[type="submit"]')
    .first();
  await submitButton.click();

  // Expect at least one aria-invalid field or role="alert" error
  const errorIndicator = page
    .locator('[aria-invalid="true"], [role="alert"], input:invalid')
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

  const form = page.locator('section#contact form').first();

  await form.locator('#contact-name, input[name="name"]').first().fill('Jane Doe');
  await form.locator('#contact-email, input[type="email"]').first().fill('jane@example.com');
  await form.locator('#contact-subject, input[name="subject"]').first().fill('Hello there');
  await form.locator('textarea').first().fill('This is a test message for the portfolio.');

  await form.locator('button[type="submit"]').first().click();

  // Success uses role="status", error uses role="alert"
  const feedbackLocator = page.locator('[role="alert"], [role="status"]').first();
  await expect(feedbackLocator).toBeVisible({ timeout: 5000 });
});

test('submitting a 1-character name shows validation error', async ({ page }) => {
  const form = page.locator('section#contact form').first();

  await form.locator('#contact-name, input[name="name"]').first().fill('A');
  await form.locator('#contact-email, input[type="email"]').first().fill('test@example.com');
  await form.locator('#contact-subject, input[name="subject"]').first().fill('Subject line here');
  await form.locator('textarea').first().fill('Some message content here.');

  await form.locator('button[type="submit"]').first().click();

  const errorLocator = page.locator('[aria-invalid="true"], [role="alert"]').first();
  await expect(errorLocator).toBeAttached();
});
