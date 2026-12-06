// Playwright automation for: InKind vendor registration flow from Google sign-in landing
// Source: tests/inkind/inkind-register-googleflow-test.md
// Manual test: https://inkind-dev.rahat.io
// Performed on: 2026-10-30

import { test, expect } from '@playwright/test';

test('inkind vendor registration via alternate route', async ({ page }) => {
  // Open the vendor app landing page
  await page.goto('https://inkind-dev.rahat.io/landing');
  
  // Verify the page is titled "AA Vendor App" and shows Continue With Google, Sign in with username, and Register
  await expect(page).toHaveTitle('AA Vendor App');
  await expect(page).toHaveText('Continue With Google');
  await expect(page).toHaveText('Sign in with username');
  await expect(page).toHaveText('Register');
  
  // Click Continue With Google (may not complete due to Google API limitations)
  await page.click('text=Continue With Google');
  
  // Observe the result: the landing page stays open and displays a loading spinner
  // Google sign-in does not continue to organization selection or registration during this run
  
  // To complete registration despite the Google sign-in limitation, navigate back to the landing page and click Register
  await page.goto('https://inkind-dev.rahat.io/landing');
  
  // Click the separate Register button (alternate route)
  await page.click('text=Register');
  
  // On "Select your organization", choose "Enter Code"
  await page.click('text=Enter Code');
  
  // Enter "dev" in Organization Code, then click Submit
  await page.fill('input[name="orgCode"]', 'dev');
  await page.click('text=Submit');
  
  // Fill the required registration fields with synthetic test data
  await page.fill('input[name="fullName"]', 'InKind Dev Test');
  await page.fill('input[name="username"]', 'indkind_dev_test_' + Date.now());
  await page.fill('input[name="password"]', 'TestPass123!');
  // Phone Number: use a synthetic test value
  await page.fill('input[name="phone"]', '+977980000000');
  // Leave Gender, Project Area, and Email Address blank
  
  // Click the registration Submit button once
  await page.click('text=Submit');
  
  // Verify navigation to "Home" and confirm the page displays "Approval Pending" and "You have not been approved yet. Please contact admin."
  await expect(page).toHaveURL('/home');
  await expect(page).toHaveText('Approval Pending');
  await expect(page).toHaveText('You have not been approved yet. Please contact admin.');
});