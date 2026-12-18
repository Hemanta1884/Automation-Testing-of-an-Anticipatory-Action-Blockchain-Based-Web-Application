const { test, expect } = require('@playwright/test');
const env = require('../config/env');
const { LoginPage } = require('../pages/LoginPage');
const { SettingsPage } = require('../pages/SettingsPage');
const { AUTH_KEYS, readAuthKeys } = require('../helpers/storage');

test.describe('Logout & Session (CVS / CVU)', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).loginAndSelectProject(env.vendorUsername, env.vendorPassword);
  });

  test('CVU-09 session persists after reload', async ({ page }) => {
    await page.reload();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByText('Vendor Balance')).toBeVisible();
  });

  test('CVS-01 sign out asks for confirmation then lands on /login', async ({ page }) => {
    const s = new SettingsPage(page);
    await s.open();
    await page.getByText('Sign Out', { exact: true }).first().click();
    await expect(page.getByText('Sign Out?')).toBeVisible();
    await page.getByRole('dialog').getByText('Sign Out', { exact: true }).click();
    await expect(page).toHaveURL(/\/login/);
  });

  test('CVS-01b cancelling the dialog keeps the session', async ({ page }) => {
    const s = new SettingsPage(page);
    await s.open();
    await page.getByText('Sign Out', { exact: true }).first().click();
    await page.getByRole('dialog').getByText('Cancel', { exact: true }).click();
    await expect(page).toHaveURL(/\/settings/);
  });

  test('CVS-02 session data is cleared and protected routes redirect', async ({ page }) => {
    const s = new SettingsPage(page);
    await s.open();
    await s.signOut();

    const keys = await readAuthKeys(page);
    for (const k of AUTH_KEYS) expect(keys[k], `${k} should be cleared`).toBeNull();

    for (const route of ['/', '/settings', '/beneficiaries']) {
      await page.goto(route);
      await expect(page).toHaveURL(/\/login/);
    }
  });

  test('CVS-03 / CVU-07 can log in again after logout', async ({ page }) => {
    const s = new SettingsPage(page);
    await s.open();
    await s.signOut();
    await new LoginPage(page).loginAndSelectProject(env.vendorUsername, env.vendorPassword);
    await expect(page.getByText('Vendor Balance')).toBeVisible();
  });
});
