// Playwright automation for: Create stakeholder
// Source: tests/stakeholder/create-stakeholder.md
// Manual test: https://aa-dev-qa.rahat.io
// Performed on: 2026-11-02

import { test, expect } from '@playwright/test';

test('create stakeholder', async ({ page }) => {
  // Open the CVA project and select Stakeholders in the project navigation
  await page.goto('https://aa-dev-qa.rahat.io');
  
  // Click Stakeholders in the project navigation
  await page.click('text=Stakeholders');
  
  // Click Create Stakeholder
  await page.click('text=Create Stakeholder');
  
  // Fill the form with synthetic test data
  await page.fill('input[name="name"]', 'Test Stakeholder');
  await page.selectOption('select[name="supportArea"]', 'Community Assistance');
  await page.fill('input[name="phone"]', '+977 980 0000000');
  await page.fill('input[name="email"]', 'test.stakeholder@example.com');
  await page.fill('input[name="designation"]', 'Test Coordinator');
  await page.fill('input[name="organization"]', 'Test Organization');
  await page.fill('input[name="district"]', 'Kathmandu');
  await page.fill('input[name="municipality"]', 'Kathmandu Metropolitan City');
  
  // Click Create
  await page.click('text=Create');
  
  // Verify the app returns to the stakeholders list and the new stakeholder appears
  // The total count increased from 1 to 2
  await expect(page).toHaveURL(/.*stakeholders.*/);
  const stakeholderCount = await page.textContent('text=Count: 2');
  expect(stakeholderCount).toContain('2');
});