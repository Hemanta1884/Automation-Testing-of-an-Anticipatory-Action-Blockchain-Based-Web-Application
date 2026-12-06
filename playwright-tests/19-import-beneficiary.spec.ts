// Playwright automation for: Import banked beneficiaries
// Source: tests/beneficiary/import-beneficiary.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-02 in the CVA project

import { test, expect } from '@playwright/test';

test('import banked beneficiaries', async ({ page }) => {
  // Open the "CVA project" and select "Project Beneficiaries" in the project navigation
  await page.goto('https://aa-dev-stellar.rahat.io');
  await page.click('text=CVA project');
  await page.click('text=Project Beneficiaries');
  
  // Click "Import Beneficiaries"
  await page.click('text=Import Beneficiaries');
  
  // Click "Download Sample", select "NRCS Flood Banked Beneficiary", and click "Download"
  await page.click('text=Download Sample');
  // await page.click('text=NRCS Flood Banked Beneficiary');
  // await page.click('text=Download');
  
  // Fill the downloaded Excel template with the test beneficiary data and save it as "nrcs_flood_banked_beneficiary_sample.xlsx"
  // (This is a manual step - file download and template filling)
  
  // In the import page, click "Choose File" and select the completed workbook
  await page.setInputFiles('input[type="file"]', 'C:\\Users\\Hemanta\\Downloads\\nrcs_flood_banked_beneficiary_sample.xlsx');
  
  // Verify the preview contains one beneficiary row ("Total Count: 1")
  const totalCount = await page.textContent('text=Total Count: 1');
  expect(totalCount).toBeTruthy();
  
  // Click "Add"
  await page.click('text=Add');
  
  // In "Create a Group?", choose "Create New Group"
  await page.click('text=Create New Group');
  
  // Enter "NRCS Flood Banked Test Group" and click "Create New Group"
  await page.fill('input[name="groupName"]', 'NRCS Flood Banked Test Group');
  await page.click('text=Create New Group');
  
  // Verify the app displays "Beneficiary uploaded successfully"
  const successMessage = await page.textContent('text=Beneficiary uploaded successfully');
  expect(successMessage).toBeTruthy();
});