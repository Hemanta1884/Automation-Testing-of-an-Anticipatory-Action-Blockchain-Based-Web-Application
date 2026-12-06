// Playwright automation for: InKind login and registration flow
// Source: tests/inkind/inkind-login-flow-test.md
// Manual test: https://inkind-dev.rahat.io
// Performed on: 2026-10-30

import { test, expect } from '@playwright/test';

test('inkind login and registration flow', async ({ page }) => {
  // Open the landing page
  await page.goto('https://inkind-dev.rahat.io/landing');
  
  // The landing page is titled "AA Vendor App" and offers "Continue With Google", "Sign in with username", and "Register"
  await expect(page).toHaveTitle('AA Vendor App');
  
  // B. Sign in with an existing test username
  // From the landing page, click "Sign in with username"
  await page.click('text=Sign in with username');
  
  // On "Select your organization", click "Enter Code", enter "dev", and submit
  await page.click('text=Enter Code');
  await page.fill('input[name="orgCode"]', 'dev');
  await page.click('text=Submit');
  
  // On "Sign in with Username", enter the existing test username and its password, then submit
  await page.fill('input[name="username"]', 'test_username_' + Date.now());
  await page.fill('input[name="password"]', 'TestPass123!');
  await page.click('text=Submit');
  
  // Verify successful authentication reaches "Home"
  await expect(page).toHaveURL('/home');
  
  // An unapproved test account is expected to show "Approval Pending" and a contact-admin message
  await expect(page).toHaveText('Approval Pending');
  await expect(page).toHaveText('Contact admin');
  
  // C. Optional logout check
  // Open Settings
  await page.click('text=Settings');
  
  // Choose Logout and confirm the logout dialog
  await page.click('text=Logout');
  await page.click('text=Confirm');
  
  // Verify the app returns to the landing page
  await expect(page).toHaveURL('/landing');
});