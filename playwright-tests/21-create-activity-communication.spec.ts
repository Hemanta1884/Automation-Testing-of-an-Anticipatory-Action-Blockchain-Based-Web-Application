// Playwright automation for: Create an activity with communications
// Source: tests/communication/create-activity-communication.md
// Manual test: https://aa-dev-qa.rahat.io
// Performed on: 2026-11-02

import { test, expect } from '@playwright/test';

test('create activity with communications', async ({ page }) => {
  // Sign in to Rahat and open the "AA-Qa (Flood)" project
  await page.goto('https://aa-dev-qa.rahat.io');
  
  // Open "Activities", then click "Add Activity"
  await page.click('text=Activities');
  await page.click('text=Add Activity');
  
  // Enter activity title: "AA QA Flood communication activity"
  await page.fill('input[name="activityTitle"]', 'AA QA Flood communication activity');
  
  // Select responsibility "hemanta" and enter responsible station "AA-QA Flood"
  await page.selectOption('select[name="responsibility"]', 'hemanta');
  await page.fill('input[name="responsibleStation"]', 'AA-QA Flood');
  
  // Select phase "READINESS" and category "Strengthening Embankments By Placing Sand Bags"
  await page.selectOption('select[name="phase"]', 'READINESS');
  await page.selectOption('select[name="category"]', 'Strengthening Embankments By Placing Sand Bags');
  
  // Enter description: "Prepare SMS outreach to beneficiary and stakeholder groups."
  await page.fill('input[name="description"]', 'Prepare SMS outreach to beneficiary and stakeholder groups.');
  
  // Click "Add Communication"
  await page.click('text=Add Communication');
  
  // Enter communication title: "AA-QA Flood preparedness update"
  await page.fill('input[name="communicationTitle"]', 'AA-QA Flood preparedness update');
  
  // Select beneficiary group "beneficiaru group" and stakeholder group "stakeholder test"
  await page.selectOption('select[name="beneficiaryGroup"]', 'beneficiaru group');
  await page.selectOption('select[name="stakeholderGroup"]', 'stakeholder test');
  
  // Select communication type "SMS" and enter: "This is a test SMS for the AA-QA Flood project. No action is required."
  await page.selectOption('select[name="communicationType"]', 'SMS');
  await page.fill('input[name="smsMessage"]', 'This is a test SMS for the AA-QA Flood project. No action is required.');
  
  // Click "Save" for the communication, then click "Add" to create the activity
  await page.click('text=Save');
  await page.click('text=Add');
  
  // Verify the app reports "Activity created successfully" and the activity includes the saved SMS communication
  const successMessage = await page.textContent('text=Activity created successfully');
  expect(successMessage).toBeTruthy();
  
  // Verify the activity includes the saved SMS communication
  await expect(page).toHaveText('AA-QA Flood preparedness update');
});