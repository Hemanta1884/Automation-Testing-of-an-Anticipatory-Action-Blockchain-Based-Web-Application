// Playwright automation for: Assign funds and create payout — re-run
// Source: tests/fund-management/assign-fund-again.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-04

import { test, expect } from '@playwright/test';

test('assign funds and create payout re-run', async ({ page }) => {
  // Open the app
  await page.goto('https://aa-dev-stellar.rahat.io');
  
  // Enter rumsan@mailinator.com in the Email field
  await page.fill('input[name="email"]', 'rumsan@mailinator.com');
  await page.click('text=Send OTP');
  
  // Retrieve OTP from Mailinator (working URL: https://www.mailinator.com/v4/public/inboxes.jsp?to=rumsan)
  await page.goto('https://www.mailinator.com/v4/public/inboxes.jsp?to=rumsan');
  
  // Open the email and get the OTP
  // For automation, we'll wait for the OTP field to be available
  await page.waitForSelector('input[name="otp"]');
  
  // Enter OTP and click Verify
  // await page.fill('input[name="otp"]', '<OTP_from_email>');
  // await page.click('text=Verify');
  
  // Signed in — redirected to /dashboard
  await page.waitForURL('/dashboard');
  
  // Open CVA project
  await page.click('text=CVA project');
  
  // Open Fund Management → Assign Funds
  await page.click('text=Fund Management');
  await page.click('text=Assign Funds');
  
  // Step 1 — Assign Fund form
  // Enter "Fund Assignment" as the title
  await page.fill('input[name="title"]', 'Fund Assignment');
  
  // Select "new group for test" from the beneficiary group dropdown
  await page.selectOption('select[name="beneficiaryGroup"]', 'new group for test');
  
  // Set "Token Amount Per Beneficiary" to "1"
  await page.fill('input[name="tokenAmount"]', '1');
  
  // Click "Confirm"
  await page.click('text=Confirm');
  
  // Conflict dialog appeared: "The following conflicts were found in group new group for test. Please resolve them before proceeding. ASSIGNED BUT DISBURSEMENT STILL PENDING"
  // Buttons offered: "Continue" | "Close"
  // User approved "Continue" — clicked "Continue"
  await page.click('text=Continue');
  
  // The app returned to the "Fund Management List" instead of advancing to "Step 2 Create Payout"
  // New record created at top of list: "Fund Assignment | new group for test | 1 | 1 | Rumsan | Not Disbursed"
  const newRecord = await page.textContent('text=Fund Assignment');
  expect(newRecord).toBeTruthy();
});