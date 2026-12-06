// Playwright automation for: Create communications
// Source: tests/communication/create-communication.md
// Manual test: https://aa-dev-stellar.rahat.io
// Performed on: 2026-11-01

import { test, expect } from '@playwright/test';

test('create communications', async ({ page }) => {
  // Open "https://aa-dev-stellar.rahat.io"
  await page.goto('https://aa-dev-stellar.rahat.io');
  
  // Enter the authorized account email and click "Send OTP"
  await page.fill('input[name="email"]', 'rumsan@mailinator.com');
  await page.click('text=Send OTP');
  
  // Retrieve the newest "Login OTP" message from the public Mailinator inbox
  // Do not include the OTP in this report
  await page.goto('https://www.mailinator.com/v4/public/inboxes.jsp?to=rumsan');
  
  // Enter the OTP in the login form and click "Verify"
  await page.waitForSelector('input[name="otp"]');
  // await page.fill('input[name="otp"]', '<OTP>');
  // await page.click('text=Verify');
  
  // From the project list, open "CVA project"
  await page.click('text=CVA project');
  
  // Open "Communications" in the project navigation
  await page.click('text=Communications');
  
  // Click "New Communication"
  await page.click('text=New Communication');
  
  // --- SMS communication ---
  // In "New Communication", leave "Communication Channel" set to "SMS"
  await page.selectOption('select[name="communicationChannel"]', 'SMS');
  
  // Enter title: "CVA SMS Communication Test 20261101"
  await page.fill('input[name="title"]', 'CVA SMS Communication Test 20261101');
  
  // Select the three beneficiary groups and the available stakeholder group listed above
  await page.selectOption('select[name="beneficiaryGroups"]', ['online 20-25', 'Offline twety - twenty five', 'online 55-57']);
  await page.selectOption('select[name="stakeholderGroup"]', 'group');
  
  // Enter message: "This is a test communication from the CVA project. No action is required."
  await page.fill('input[name="message"]', 'This is a test communication from the CVA project. No action is required.');
  
  // Click "Create Communication" in the confirmation dialog
  await page.click('text=Create Communication');
  await page.click('text=Create Communication'); // Second click in confirmation
  
  // Verify the record appears in the communications list as "Pending" with delivery status "0/4"
  await expect(page).toHaveText('Pending');
  
  // --- Email communication ---
  // Click "New Communication"
  await page.click('text=New Communication');
  
  // Set "Communication Channel" to "Email"
  await page.selectOption('select[name="communicationChannel"]', 'Email');
  
  // Enter title: "CVA Email Communication Test 20261101"
  await page.fill('input[name="title"]', 'CVA Email Communication Test 20261101');
  
  // Enter subject: "CVA Project Communication Test"
  await page.fill('input[name="subject"]', 'CVA Project Communication Test');
  
  // Select the same three beneficiary groups and available stakeholder group
  await page.selectOption('select[name="beneficiaryGroups"]', ['online 20-25', 'Offline twety - twenty five', 'online 55-57']);
  await page.selectOption('select[name="stakeholderGroup"]', 'group');
  
  // Enter email body: "This is a test communication from the CVA project. No action is required."
  await page.fill('input[name="emailBody"]', 'This is a test communication from the CVA project. No action is required.');
  
  // Click "Create Communication" in the confirmation dialog
  await page.click('text=Create Communication');
  await page.click('text=Create Communication'); // Second click in confirmation
  
  // Verify the record appears in the communications list as "Pending" with delivery status "0/4"
  await expect(page).toHaveText('Pending');
  
  // --- Voice communication ---
  // Click "New Communication"
  await page.click('text=New Communication');
  
  // Set "Communication Channel" to "Voice"
  await page.selectOption('select[name="communicationChannel"]', 'Voice');
  
  // Enter title: "CVA Voice Communication Test 20261101"
  await page.fill('input[name="title"]', 'CVA Voice Communication Test 20261101');
  
  // Select the same three beneficiary groups and available stakeholder group
  await page.selectOption('select[name="beneficiaryGroups"]', ['online 20-25', 'Offline twety - twenty five', 'online 55-57']);
  await page.selectOption('select[name="stakeholderGroup"]', 'group');
  
  // Under "Voice Message Source", keep "Upload Audio" selected and attach the audio file provided from Downloads
  // await page.setInputFiles('input[name="audioFile"]', 'C:\\Users\\Hemanta\\Downloads\\ElevenLabs_2026-09-22T06_07_43_Adam - Dominant, Firm_pre_sp100_s50_sb75_se0_b_m2.mp3');
  
  // Click "Create Communication" in the confirmation dialog
  await page.click('text=Create Communication');
  await page.click('text=Create Communication'); // Second click in confirmation
  
  // Verify the record appears in the communications list as "Pending" with delivery status "0/4"
  await expect(page).toHaveText('Pending');
});