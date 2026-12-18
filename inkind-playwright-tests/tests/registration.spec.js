const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { vendor } = require('../helpers/data');
const { enterOrgCode } = require('../helpers/orgCode');

// Each run registers a NEW disposable vendor on the dev environment (stays "Pending" in Core admin).
// The pending state renders at /tabs/home with "Approval Pending" text (no dedicated route).
const PENDING_TEXT = 'Approval Pending';

test.describe('Registration (IVR)', () => {
  test('IVR-01 / IVR-02 Register here opens the org-code step, valid code opens the form', async ({ page }) => {
    await page.goto('/landing', { waitUntil: 'domcontentloaded' });
    await page.getByText('Register here').click();
    await expect(page).toHaveURL(/select-organization/);
    await enterOrgCode(page, 'dev');
    await expect(page).toHaveURL(/register-username/);
  });

  test('IVR-03 wrong organization code is rejected', async ({ page }) => {
    await page.goto('/landing', { waitUntil: 'domcontentloaded' });
    await page.getByText('Register here').click();
    await enterOrgCode(page, 'wrong123', { expectValid: false });
    await expect(page.getByText('Organization not found. Please check and try again.')).toBeVisible();
    await expect(page).toHaveURL(/select-organization/);
  });

  test('IVR-05 registration form shows the expected fields', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await expect(page.getByPlaceholder('Enter Full Name').last()).toBeVisible();
    await expect(page.getByPlaceholder('Enter Username').last()).toBeVisible();
    await expect(page.getByPlaceholder('Enter Password').last()).toBeVisible();
    await expect(page.getByPlaceholder('Phone Number').last()).toBeVisible();
    await expect(page.getByText('Gender', { exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('Enter Project Area').last()).toBeVisible();
    await expect(page.getByPlaceholder('Enter Email (Optional)').last()).toBeVisible();
  });

  test('IVR-06 / IVR-17 register with required fields only (project area and email empty)', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor());
    await reg.submit();
    await expect(page).toHaveURL(/\/tabs\/home/);
    await expect(page.getByText(PENDING_TEXT)).toBeVisible();
  });

  test('IVR-07 register with all fields filled', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor({ projectArea: 'Education', email: `qa.auto.${Date.now()}@mailinator.com` }));
    await reg.submit();
    await expect(page).toHaveURL(/\/tabs\/home/);
    await expect(page.getByText(PENDING_TEXT)).toBeVisible();
  });

  test('IVR-18 invalid email format is rejected', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor({ email: 'abc.com' }));
    await page.getByPlaceholder('Enter Username').last().click(); // blur the email field
    await expect(page.getByText('Please enter valid email')).toBeVisible();
  });
// Not in the workbook: the live app also restricts the name to letters and spaces.
  test('IVR-08b full name rejects digits', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor({ name: 'QA123' }));
    await reg.fill({ ...v, name: 'QA123' }); // digits are rejected by the live validator
    await page.getByPlaceholder('Enter Username').last().click();
    await expect(page.getByText('Name must only contain letters and spaces')).toBeVisible();
  });

  test('IVR-23 / IVR-24 pending vendor cannot reach protected pages', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor());
    await reg.submit();
    await expect(page.getByText(PENDING_TEXT)).toBeVisible();
    for (const route of ['/tabs/settings', '/tabs/beneficiaries', '/tabs/charge-beneficiary']) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expect(page.getByText(PENDING_TEXT)).toBeVisible();
    }
  });

  test('IVR-26 pending page stays pending without admin action', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor());
    await reg.submit();
    await expect(page.getByText(PENDING_TEXT)).toBeVisible();
    await page.getByText('Refresh').click();
    await expect(page.getByText(PENDING_TEXT)).toBeVisible();
  });
});
