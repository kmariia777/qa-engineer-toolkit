// Mon — Login once, reuse everywhere with storageState
// Why: logging in through the UI in every test is slow and flaky.
// Log in once, save the session, reuse it for all authenticated tests.
//
// Setup: run this file first, or split the first test into login.setup.ts
// and reference it in playwright.config.ts as a setup project.
// Swap in your own app's URLs and selectors.

import { test, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

test('authenticate and save session', async ({ page }) => {
  await page.goto('https://example-app.com/login'); // swap for your app

  await page.getByLabel('Email').fill('qa-test@example.com');
  await page.getByLabel('Password').fill('test-password');
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Wait for something only a logged-in user sees, not a fixed sleep
  await expect(page.getByText('Dashboard')).toBeVisible();

  await page.context().storageState({ path: authFile });
});

test.describe('authenticated area', () => {
  test.use({ storageState: authFile });

  test('dashboard loads without logging in again', async ({ page }) => {
    await page.goto('https://example-app.com/dashboard');
    await expect(page.getByText('Welcome back')).toBeVisible();
  });

  test('account page is accessible', async ({ page }) => {
    await page.goto('https://example-app.com/account');
    await expect(page.getByText('qa-test@example.com')).toBeVisible();
  });
});
