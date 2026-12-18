const { test, expect } = require('@playwright/test');
const env = require('../config/env');
const { loginAsVendor } = require('../helpers/auth');
const { SettingsPage } = require('../pages/SettingsPage');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Logout & Session (IVX / IVU)', () => {
  test('IVU-09 session persists after a reload', async ({ page }) => {
    await loginAsVendor(page);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/tabs\/home/);
    await expect(page.getByText('Dashboard', { exact: true }).first()).toBeVisible();
  });

  test('IVX-07a Logout asks for confirmation; Cancel keeps the session', async ({ page }) => {
    await loginAsVendor(page);
    const settings = new SettingsPage(page);
    await settings.open();
    await settings.clickLogout();
    await expect(page.getByText('Are you sure you want to logout?')).toBeVisible();
    await settings.cancelLogout();
    await expect(page.getByText('Are you sure you want to logout?')).toBeHidden();
    await expect(page).toHaveURL(/tabs\/settings/);
  });

  test('IVX-07 Confirm logout returns to the landing page', async ({ page }) => {
    await loginAsVendor(page);
    const settings = new SettingsPage(page);
    await settings.open();
    await settings.logout();
    await expect(page).toHaveURL(/landing|login|select-organization/);
    await expect(page.getByText('Continue With Username')).toBeVisible();
  });

  test('IVX-08 protected pages redirect to landing after logout', async ({ page }) => {
    await loginAsVendor(page);
    const settings = new SettingsPage(page);
    await settings.open();
    await settings.logout();
    await expect(page.getByText('Continue With Username')).toBeVisible();
    for (const route of ['/tabs/home', '/tabs/settings', '/tabs/beneficiaries']) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/landing/);
    }
    await page.goBack();
    await expect(page.getByText('Recent Transactions')).toBeHidden();
  });

  test('IVU-07 can log in again after logout', async ({ page }) => {
    await loginAsVendor(page);
    const settings = new SettingsPage(page);
    await settings.open();
    await settings.logout();
    await new LoginPage(page).loginWith(env.vendorUsername, env.vendorPassword);
    await expect(page).toHaveURL(/\/tabs\/home/);
  });

  test('IVZ-03 logged-out visitor is redirected from a protected URL to landing', async ({ page }) => {
    await page.goto('/tabs/settings', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/landing/);
  });
});
