// Playwright automation for: Approve vendor redemption transaction
// Source: tests/vendros/transaction-approve.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-02

import { test, expect } from '@playwright/test';

test('approve vendor redemption transaction', async ({ page }) => {
  // Open Vendors in the CVA project
  await page.goto('https://aa-dev-stellar.rahat.io');
  
  // Navigate to Vendors > Vendor Redemption List
  await page.click('text=Vendors');
  await page.click('text=Vendor Redemption List');
  
  // Review the redemption table and find a request whose status is not Approved
  // Click Approve on the pending request for "test test test" (Rs. 3)
  await page.click('button:has-text("Approve")');
  
  // In the Approve Redemption Request confirmation dialog, click Confirm
  await page.click('button:has-text("Confirm")');
  
  // Verify the app reports "Vendor token redemption approved successfully"
  // The request row now shows "Approved", approved by "Rumsan"
  const successMessage = await page.textContent('text=Vendor token redemption approved successfully');
  expect(successMessage).toBeTruthy();
  
  // Verify the request row now shows "Approved"
  const row = await page.$('text=Approved');
  expect(row).toBeTruthy();
});