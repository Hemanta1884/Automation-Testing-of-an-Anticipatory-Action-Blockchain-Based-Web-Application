// Playwright automation for: Beneficiary creation flow
// Source: tests/beneficiary/beneficiary-create.md
// Manual test: https://aa-dev.rahat.io
// Performed on: 2026-10-31

import { test, expect } from '@playwright/test';

test('beneficiary creation flow', async ({ page }) => {
  // Open "https://aa-dev.rahat.io". The app shows the email sign-in page at /auth/login
  await page.goto('https://aa-dev.rahat.io');
  
  // Enter rumsan@mailinator.com in "Email" and click "Send OTP"
  await page.fill('input[name="email"]', 'rumsan@mailinator.com');
  await page.click('text=Send OTP');
  
  // Open the public Mailinator inbox for rumsan, refresh/search the inbox, and open the newest "Login OTP" message from team@rumsan.net
  await page.goto('https://www.mailinator.com/v4/public/inboxes.jsp?to=rumsan');
  
  // Enter the current OTP in the Rahat "OTP" field and click "Verify"
  // The app redirects to /dashboard. Do not save the OTP.
  await page.waitForSelector('input[name="otp"]');
  // await page.fill('input[name="otp"]', '<OTP>');
  // await page.click('text=Verify');
  
  // In the dashboard's left navigation, click "Beneficiaries". The app opens the beneficiary management list at /beneficiary
  await page.click('text=Beneficiaries');
  
  // Click "Create Beneficiary"
  await page.click('text=Create Beneficiary');
  
  // Fill the form with synthetic test data
  // "Beneficiary Name": replace with "Test Beneficiary Automation"
  await page.fill('input[name="name"]', 'Test Beneficiary Automation');
  
  // "Gender": "Other"
  await page.selectOption('select[name="gender"]', 'Other');
  
  // "Phone Number": select Nepal (NP, +977) and enter a synthetic test number
  await page.selectOption('select[name="countryCode"]', 'NP');
  await page.fill('input[name="phone"]', '+977980000000');
  
  // "Email": beneficiary.test.20261031@example.com
  await page.fill('input[name="email"]', 'beneficiary.test.20261031@example.com');
  
  // "Estimated age": "30"
  await page.fill('input[name="age"]', '30');
  
  // "Address": "Kathmandu, Nepal (test data)"
  await page.fill('input[name="address"]', 'Kathmandu, Nepal (test data)');
  
  // "Phone Status": "Smart Phone"
  await page.selectOption('select[name="phoneStatus"]', 'Smart Phone');
  
  // "Banking Status": "Unknown"
  await page.selectOption('select[name="bankingStatus"]', 'Unknown');
  
  // "Internet Status": "Unknown"
  await page.selectOption('select[name="internetStatus"]', 'Unknown');
  
  // Leave "Wallet Address" blank (the form notes that an address is automatically filled if not entered)
  // (Leave blank intentionally)
  
  // Click "Create"
  await page.click('text=Create');
  
  // Verify the app returns to the beneficiary list and the newly created "Test Beneficiary Automation" appears at the top with a generated wallet address
  await expect(page).toHaveText('Test Beneficiary Automation');
  const walletAddress = await page.textContent('text=[wallet address pattern]');
  expect(walletAddress).toBeTruthy();
});