// Playwright automation for: Multiple beneficiary creation flow
// Source: tests/beneficiary/multiple-beneficiary-create.md
// Manual test: https://aa-dev.rahat.io
// Performed on: 2026-10-31

import { test, expect } from '@playwright/test';

test('multiple beneficiary creation', async ({ page }) => {
  // Open "Beneficiaries" from the app's left navigation
  await page.goto('https://aa-dev.rahat.io/beneficiary');
  
  // For each beneficiary (creating 4 of 10 during this run):
  // 1. Open "Beneficiaries" from the app's left navigation (already there)
  // 2. Click "Create Beneficiary"
  // 3. Enter a unique synthetic beneficiary name using letters and spaces
  // 4. Select Nepal (NP, +977) and enter a synthetic phone number (omitted)
  // 5. Enter the test details needed for that record. For records with optional fields left blank, allow the app's default status values to remain.
  // 6. Leave "Wallet Address" blank (the app generates an address)
  // 7. Click "Create"
  // 8. Wait for "Beneficiary added successfully!" notification and verify the new beneficiary is visible in the list before submitting another
  
  const beneficiaryNames = [
    'Test Beneficiary Alpha',
    'Test Beneficiary Beta',
    'Test Beneficiary Gamma',
    'Test Beneficiary Delta'
  ];
  
  for (const name of beneficiaryNames) {
    // Click "Create Beneficiary"
    await page.click('text=Create Beneficiary');
    
    // Enter a unique synthetic beneficiary name using letters and spaces
    await page.fill('input[name="name"]', name);
    
    // Select Nepal (NP, +977)
    await page.selectOption('select[name="countryCode"]', 'NP');
    
    // Enter synthetic phone number (omitted from report - using placeholder)
    await page.fill('input[name="phone"]', '+977980000000');
    
    // Leave "Wallet Address" blank (allow the app to generate an address)
    // (Wallet field left blank intentionally)
    
    // Click "Create"
    await page.click('text=Create');
    
    // Wait for "Beneficiary added successfully!" notification
    await page.waitForText('Beneficiary added successfully!');
    
    // Verify the new beneficiary is visible in the list before submitting another
    await expect(page).toHaveText(name);
  }
});