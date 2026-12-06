// Playwright automation for: Import beneficiaries from Community Tool
// Source: tests/beneficiary/import-beneficiary-ct.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-02

import { test, expect } from '@playwright/test';

test('import beneficiaries from community tool', async ({ page }) => {
  // From the dashboard, open "Beneficiaries"
  await page.goto('https://aa-dev-stellar.rahat.io/beneficiary');
  
  // Click "Import beneficiaries" and choose "Import from Community Tool"
  await page.click('text=Import beneficiaries');
  await page.click('text=Import from Community Tool');
  
  // Review the import table with columns "Group Name", "Beneficiary Count", "Status", "Created At", and "Actions"
  // Locate an import row with status "New". The batch used in this run was "import_2026-09-21(07H:58M:21S)", with "10" beneficiaries.
  // For automation, we'll locate the first "New" status row
  await page.waitForSelector('tr.status-New');
  
  // Click "Start Import" in that row's "Actions"
  await page.click('button:has-text("Start Import")');
  
  // Review the "Confirm Import" dialog. It listed the batch name and 10 beneficiaries, and warned that beneficiaries will sync to assigned projects and may update existing beneficiary records.
  await page.waitForSelector('text=Confirm Import');
  
  // Click "Start Import" in the confirmation dialog
  await page.click('text=Start Import');
  
  // Verify the batch status changes from "New" to "Processing"
  const processingStatus = await page.textContent('text=Processing');
  expect(processingStatus).toBeTruthy();
  
  // Refresh the browser and check the batch status again
  await page.reload();
  
  // After refresh, the batch status should be "Imported"
  const importedStatus = await page.textContent('text=Imported');
  expect(importedStatus).toBeTruthy();
});