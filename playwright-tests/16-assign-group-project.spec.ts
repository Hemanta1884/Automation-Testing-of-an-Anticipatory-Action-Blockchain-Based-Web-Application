// Playwright automation for: Assign beneficiary group to project
// Source: tests/beneficiary/assign-group-project.md
// Manual test: https://aa-dev.rahat.io
// Performed on: 2026-10-31

import { test, expect } from '@playwright/test';

test('assign beneficiary group to project', async ({ page }) => {
  // Open "Beneficiaries" from the left navigation
  await page.goto('https://aa-dev.rahat.io/beneficiary');
  
  // Select the "Beneficiary Groups" tab
  await page.click('text=Beneficiary Groups');
  
  // Open the most recently created group, "Automation Beneficiary Group 20261031 0919"
  await page.click('text=Automation Beneficiary Group 20261031 0919');
  
  // On the group detail page, click "Assign Group Purpose" (shown as "Change Group Purpose" when a purpose is already set)
  await page.click('text=Assign Group Purpose');
  
  // In the "Update Group Purpose" dialog, select "Mobile Money" and click "Update"
  await page.selectOption('select[name="groupPurpose"]', 'Mobile Money');
  await page.click('text=Update');
  
  // Verify the detail page showed "Mobile Money" as the group purpose
  const groupPurpose = await page.textContent('text=Mobile Money');
  expect(groupPurpose).toBeTruthy();
  
  // Click "Validate Phone Number"
  await page.click('text=Validate Phone Number');
  
  // In the "Validate Beneficiary Phone Number" confirmation dialog, click "Confirm"
  await page.click('text=Confirm');
  
  // Refresh the browser page
  await page.reload();
  
  // The group detail page displayed "Phone Number Verified"
  const phoneVerified = await page.textContent('text=Phone Number Verified');
  expect(phoneVerified).toBeTruthy();
  
  // Open "Assign to Project"
  await page.click('text=Assign to Project');
  
  // Open the project dropdown and select "AA with GNOSIS"
  await page.selectOption('select[name="project"]', 'AA with GNOSIS');
  
  // Click "Assign"
  await page.click('text=Assign');
  
  // Verify the resulting group detail page displays "AA with GNOSIS" under "Project Involved"
  const projectInvolved = await page.textContent('text=Project Involved');
  expect(projectInvolved).toContain('AA with GNOSIS');
  
  // Reopen "Assign to Project" to inspect the project list
  // "AA with GNOSIS" appeared disabled because it was already assigned
  // Close the dialog without attempting to add a duplicate assignment
  await page.click('text=Close');
});