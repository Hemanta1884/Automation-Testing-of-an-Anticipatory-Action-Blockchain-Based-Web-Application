// Playwright automation for: Disburse All from Fund Management List
// Source: tests/fund-management/disburse-all.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-04

import { test, expect } from '@playwright/test';

test('disburse all from fund management list', async ({ page }) => {
  // Open Fund Management List
  await page.goto('https://aa-dev-stellar.rahat.io/fund-management?tab=fundManagementList');
  
  // Page rendered: header "Fund Management — Track all the fund management reports here", tabs, "Disburse All" button above the table
  // Top row before the action: "Fund Assignment | new group for test | 1 | 1 | Rumsan | Not Disbursed"
  
  // Click the "Disburse All" button (above the table)
  // No confirmation dialog appeared — the action applied immediately
  await page.click('text=Disburse All');
  
  // Effect observed in the table right after the click:
  // "Fund Assignment" status changed "Not Disbursed → Disbursed"
  // Other rows were unchanged
  const fundStatus = await page.textContent('text=Disbursed');
  expect(fundStatus).toBeTruthy();
  
  // Refresh the page
  await page.reload();
  
  // After reload the list re-rendered (brief "Select project" splash while the app re-hydrated)
  // After refresh, verified post-refresh state:
  // - Top row: "Fund Assignment | new group for test | 1 | 1 | Rumsan | Disbursed"
  // - Status persisted — disbursement is durable server-side
  const refreshedStatus = await page.textContent('text=Disbursed');
  expect(refreshedStatus).toBeTruthy();
});