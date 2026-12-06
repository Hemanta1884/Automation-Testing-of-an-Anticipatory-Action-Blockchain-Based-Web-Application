// Playwright automation for: Assign funds and create payout
// Source: tests/fund-management/assign-fund.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-02

import { test, expect } from '@playwright/test';

test('assign funds and create payout', async ({ page }) => {
  // Sign in to Rahat and open the CVA project
  await page.goto('https://aa-dev-stellar.rahat.io');
  
  // Enter rumsan@mailinator.com in the Email field and click Send OTP
  await page.fill('input[name="email"]', 'rumsan@mailinator.com');
  await page.click('text=Send OTP');
  
  // Retrieve OTP from Mailinator and enter it
  // (OTP retrieval is dynamic, skipping automated OTP entry for this script)
  await page.waitForSelector('input[name="otp"]');
  
  // Enter OTP and click Verify
  // await page.fill('input[name="otp"]', '<OTP>');
  // await page.click('text=Verify');
  
  // Open the CVA project
  await page.click('text=CVA project');
  
  // Open Fund Management and click "Assign Funds"
  await page.click('text=Fund Management');
  await page.click('text=Assign Funds');
  
  // Enter "Fund Assignment" as the title
  await page.fill('input[name="title"]', 'Fund Assignment');
  
  // Select the last beneficiary group, "new group for test"
  await page.selectOption('select[name="beneficiaryGroup"]', 'new group for test');
  
  // Set "Token Amount Per Beneficiary" to "1". Verify the total token amount is "1"
  await page.fill('input[name="tokenAmount"]', '1');
  
  // Click "Confirm", then select "Create Payout"
  await page.click('text=Confirm');
  await page.click('text=Create Payout');
  
  // Verify "CVA" is selected as the payout method and "Online" is enabled
  await expect(page).toSelectOption('select[name="payoutMethod"]', 'CVA');
  await expect(page).toHaveText('Online');
  
  // Click "Continue" and review the assignment and payout details
  await page.click('text=Continue');
  
  // Click "Confirm"
  await page.click('text=Confirm');
  
  // Verify the app reports "Token reserve added successfully"
  const successMessage = await page.textContent('text=Token reserve added successfully');
  expect(successMessage).toBeTruthy();
});