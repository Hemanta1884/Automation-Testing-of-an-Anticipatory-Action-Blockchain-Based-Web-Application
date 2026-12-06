// Playwright automation for: Individual disburse from fund View Details
// Source: tests/fund-management/individual-disburse.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-04

import { test, expect } from '@playwright/test';

test('individual disburse from fund', async ({ page }) => {
  // Open Fund Management List
  await page.goto('https://aa-dev-stellar.rahat.io/fund-management?tab=fundManagementList');
  
  // Locate the top row "Fund Assignment | new group for test | 1 | 1 | Rumsan | Not Disbursed"
  // In the Actions column, click the eye icon button (View Details)
  await page.click('button[title="View Details"]');
  
  // Fund View Details page observed:
  // - Header: "Fund Assignment — Not Disbursed"
  // - "Disburse" button
  // - Tokens 1 · Total Beneficiaries 1 · wallet GDMVKIOKHTQXCBD… · 1 Token Value Rs. 1
  // - Group "new group for test" — beneficiary table columns: Wallet Address | Token Amount | Actions
  // - Row: GDMVKIOKHTQXCBD… | 1 | (eye icon action)
  
  // Click the "Disburse" button
  await page.click('text=Disburse');
  
  // Confirmation appeared: "Disburse fund?" / "Fund will be disbursed. Are you sure you want to proceed?" / Cancel | Confirm
  await page.click('text=Confirm');
  
  // After Confirm, the prompt and Confirm button were no longer in the DOM
  // User requested a page refresh
  await page.reload();
  
  // After reload, the fund details page showed:
  // - Status still "Not Disbursed"
  // - Tokens 1 · Total Beneficiaries 1 · wallet GDMVKIOKHTQXCBD… · 1
  // - "Disburse" button available; confirmation dialog closed
  const status = await page.textContent('text=Not Disbursed');
  expect(status).toBeTruthy();
});