// Playwright automation for: Create beneficiary group
// Source: tests/beneficiary/create-beneficiary-group.md
// Manual test: https://aa-dev.rahat.io
// Performed on: 2026-10-31

import { test, expect } from '@playwright/test';

test('create beneficiary group', async ({ page }) => {
  // Open the "Beneficiaries" section from the left navigation
  await page.goto('https://aa-dev.rahat.io/beneficiary');
  
  // Select the "Beneficiary" tab to display the beneficiary table
  await page.click('text=Beneficiaries');
  
  // Identify the first five rows on the table's first page
  // - Test Beneficiary Delta
  // - Test Beneficiary Gamma
  // - Test Beneficiary Beta
  // - Test Beneficiary Alpha
  // - Test Beneficiary Automation
  await page.waitForSelector('tr.beneficiary-row:first-child');
  
  // Select each row using its "Select row" checkbox. Confirm the toolbar displays "5 - Beneficiary Selected"
  await page.click('select[row-selector]:first-child'); // Select first row
  // Select remaining rows
  await page.click('select[row-selector]:nth-child(2)');
  await page.click('select[row-selector]:nth-child(3)');
  await page.click('select[row-selector]:nth-child(4)');
  await page.click('select[row-selector]:nth-child(5)');
  
  // Confirm the toolbar displays "5 - Beneficiary Selected"
  const selectedCount = await page.textContent('text=5 - Beneficiary Selected');
  expect(selectedCount).toBeTruthy();
  
  // Click "5 - Beneficiary Selected" to open the selection actions
  await page.click('text=5 - Beneficiary Selected');
  
  // Choose "Create Group"
  await page.click('text=Create Group');
  
  // In the "Create Group" dialog, enter the unique group name: "Automation Beneficiary Group 20261031 0919"
  await page.fill('input[name="groupName"]', 'Automation Beneficiary Group 20261031 0919');
  
  // Click "Create"
  await page.click('text=Create');
  
  // Verify the app displays "Beneficiary group added successfully"
  const successMessage = await page.textContent('text=Beneficiary group added successfully');
  expect(successMessage).toBeTruthy();
});