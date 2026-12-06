// Playwright automation for: Add existing stakeholder to existing group
// Source: tests/stakeholder/add-existing-stakeholder-group.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-02

import { test, expect } from '@playwright/test';

test('add existing stakeholder to existing group', async ({ page }) => {
  // Open the CVA project and select Stakeholders in the project navigation
  await page.goto('https://aa-dev-stellar.rahat.io');
  
  // Click Stakeholders in the project navigation
  await page.click('text=Stakeholders');
  
  // Click Import Stakeholders
  await page.click('text=Import Stakeholders');
  
  // Click Choose File and select the workbook
  await page.setInputFiles('input[type="file"]', 'C:\\Users\\Hemanta\\Downloads\\stakeholder1.xlsx');
  
  // Verify the workbook preview contains the expected stakeholder row
  const previewRow = await page.textContent('text=Sample stakeholder name');
  expect(previewRow).toBeTruthy();
  
  // Click Validate
  await page.click('text=Validate');
  
  // Verify validation succeeds. The row is identified as "Existing stakeholder will be updated"
  const validationMessage = await page.textContent('text=Existing stakeholder will be updated');
  expect(validationMessage).toBeTruthy();
  
  // Click Import
  await page.click('text=Import');
  
  // In the "Create a Group?" prompt, choose "Select group"
  await page.click('text=Select group');
  
  // Select the existing "Test Stakeholder Group" and click "Import with Group"
  await page.selectOption('select[name="group"]', 'Test Stakeholder Group');
  await page.click('text=Import with Group');
  
  // Verify the app returns to the stakeholder groups list and displays "Stakeholders imported successfully!"
  const successMessage = await page.textContent('text=Stakeholders imported successfully!');
  expect(successMessage).toBeTruthy();
});