// Playwright automation for: Create stakeholder group
// Source: tests/stakeholder/create-stakeholder-group.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-02

import { test, expect } from '@playwright/test';

test('create stakeholder group', async ({ page }) => {
  // Open the CVA project and select Stakeholders in the project navigation
  await page.goto('https://aa-dev-stellar.rahat.io');
  
  // Click Stakeholders in the project navigation
  await page.click('text=Stakeholders');
  
  // Select the Stakeholders Groups tab
  await page.click('text=Stakeholder Groups');
  
  // Click Create Stakeholder Group
  await page.click('text=Create Stakeholder Group');
  
  // Enter "Test Stakeholder Group" as the Stakeholder Group Name
  await page.fill('input[name="groupName"]', 'Test Stakeholder Group');
  
  // Select "Select all" in the stakeholder table
  await page.click('text=Select all');
  
  // The app showed "2 stakeholders" selected
  await page.click('text=Add (2 stakeholders)');
  
  // Verify the app returns to the stakeholder groups list and displays success notification
  const successNotification = await page.textContent('text=Stakeholders Group added successfully');
  expect(successNotification).toBeTruthy();
});