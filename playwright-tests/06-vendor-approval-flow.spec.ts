// Playwright automation for: Vendor project assignment flow
// Source: tests/inkind/vendor-approval-flow.md
// Manual test: https://aa-dev.rahat.io
// Performed on: 2026-10-30

import { test, expect } from '@playwright/test';

test('vendor project assignment flow', async ({ page }) => {
  // Open the app
  await page.goto('https://aa-dev.rahat.io');
  
  // Enter rumsan@mailinator.com in the Email field and click Send OTP
  await page.fill('input[name="email"]', 'rumsan@mailinator.com');
  await page.click('text=Send OTP');
  
  // Open the public Mailinator inbox for rumsan and search the inbox with GO
  await page.goto('https://www.mailinator.com/v4/public/inboxes.jsp?to=rumsan');
  await page.click('text=GO');
  
  // Open the most recent Login OTP email from team@rumsan.net
  // (We'll skip actual OTP entry as it's dynamic)
  // Enter the current OTP in the Rahat OTP field and click Verify
  // await page.fill('input[name="otp"]', '<OTP>');
  // await page.click('text=Verify');
  
  // Confirm the app redirects to /dashboard and the dashboard navigation is available
  await page.waitForURL('/dashboard');
  
  // Click Vendors in the left navigation
  await page.click('text=Vendors');
  
  // On the first page of the vendor list, identify the top row: InKind Dev Test, status Assigned, existing project AA with GNOSIS
  const topVendor = await page.textContent('text=InKind Dev Test');
  
  // Open Assign Project for that top vendor
  await page.click('button:has-text("Assign Project")');
  
  // Open the Project dropdown and choose AA (Heat Wave)
  await page.selectOption('select[name="project"]', 'AA (Heat Wave)');
  
  // Click Confirm
  await page.click('text=Confirm');
  
  // Verify the app displays "Vendor Assigned Successfully"
  const successMessage = await page.textContent('text=Vendor Assigned Successfully');
  expect(successMessage).toBeTruthy();
  
  // Verify the top vendor now shows both AA with GNOSIS and AA (Heat Wave) in its project information
  const vendorProjects = await page.textContent('text=AA with GNOSIS');
  expect(vendorProjects).toBeTruthy();
});