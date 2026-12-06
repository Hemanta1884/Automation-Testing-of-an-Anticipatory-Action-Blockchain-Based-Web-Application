// Playwright automation for: Bulk upload stakeholders
// Source: tests/stakeholder/bulk-upload-stakeholder.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-02

import { test, expect } from '@playwright/test';

test('bulk upload stakeholders', async ({ page }) => {
  // Open the CVA project and select Stakeholders in the project navigation
  await page.goto('https://aa-dev-stellar.rahat.io');
  
  // Click Stakeholders in the project navigation
  await page.click('text=Stakeholders');
  
  // Click Import Stakeholders
  await page.click('text=Import Stakeholders');
  
  // In the import page, click Choose File and select the workbook
  await page.setInputFiles('input[type="file"]', 'C:\\Users\\Hemanta\\Downloads\\stakeholder1.xlsx');
  
  // Verify the preview contains one row
  const previewRow = await page.textContent('text=Sample stakeholder name');
  expect(previewRow).toBeTruthy();
  
  // Click Validate
  await page.click('text=Validate');
  
  // Verify the page reports "Validation successful! You can now import the stakeholders."
  const validationMessage = await page.textContent('text=Validation successful! You can now import the stakeholders.');
  expect(validationMessage).toBeTruthy();
  
  // Click Import
  await page.click('text=Import');
  
  // In the "Create a Group?" prompt, select "Skip"
  await page.click('text=Skip');
  
  // Verify the success notification "Stakeholders imported successfully!"
  const successMessage = await page.textContent('text=Stakeholders imported successfully!');
  expect(successMessage).toBeTruthy();
});