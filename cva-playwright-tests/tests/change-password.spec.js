const { test, expect } = require('@playwright/test');
const env = require('../config/env');
const { LoginPage } = require('../pages/LoginPage');
const { SettingsPage } = require('../pages/SettingsPage');

const TEMP_PASSWORD = 'Tmp#Change-9876';

test.describe('Settings - Change Password (CVP)', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).loginAndSelectProject(env.vendorUsername, env.vendorPassword);
    const settings = new SettingsPage(page);
    await settings.open();
    await settings.openChangePassword();
  });

  test('CVP-01 wrong current password is rejected', async ({ page }) => {
    const s = new SettingsPage(page);
    const [resp] = await Promise.all([
      page.waitForResponse((r) => r.request().method() !== 'GET' && r.status() === 401),
      s.submitChangePassword('Wrong-Current-1!', TEMP_PASSWORD),
    ]);
    expect(resp.status()).toBe(401);
    await expect(page.getByText('Password updated')).toHaveCount(0);
  });

  test('CVP-02 confirm password mismatch', async ({ page }) => {
    await new SettingsPage(page).submitChangePassword(env.vendorPassword, TEMP_PASSWORD, 'Different#1234');
    await expect(page.getByText('Passwords do not match')).toBeVisible();
  });

  test('CVP-03 new password same as current', async ({ page }) => {
    await new SettingsPage(page).submitChangePassword(env.vendorPassword, env.vendorPassword);
    await expect(page.getByText('New password must be different from your current one')).toBeVisible();
  });

  test('CVP-04 new password shorter than 8 characters', async ({ page }) => {
    await new SettingsPage(page).submitChangePassword(env.vendorPassword, 'Qa1');
    await expect(page.getByText('Password must be at least 8 characters')).toBeVisible();
  });

  test('CVP-05 empty current password', async ({ page }) => {
    await new SettingsPage(page).submitChangePassword('', TEMP_PASSWORD);
    await expect(page.getByText('Enter your current password')).toBeVisible();
  });

  test('CVP-06 empty confirm password', async ({ page }) => {
    await new SettingsPage(page).submitChangePassword(env.vendorPassword, TEMP_PASSWORD, '');
    await expect(page.getByText('Re-enter your new password')).toBeVisible();
  });

  // CVP-07..09 mutate the real password and then restore it, so the suite stays re-runnable.
  test('CVP-07/08/09 change, old rejected, new works, then restore', async ({ page, browser }) => {
    const s = new SettingsPage(page);
    await s.submitChangePassword(env.vendorPassword, TEMP_PASSWORD);
    await expect(page.getByText('Password updated')).toBeVisible(); // CVP-07

    try {
      await s.signOut();

      // CVP-08: old password no longer works
      const ctx1 = await browser.newContext();
      const p1 = await ctx1.newPage();
      const login1 = new LoginPage(p1);
      await login1.loginWith(env.vendorUsername, env.vendorPassword);
      await expect(login1.errorText).toBeVisible();
      await ctx1.close();

      // CVP-09: new password works
      const ctx2 = await browser.newContext();
      const p2 = await ctx2.newPage();
      await new LoginPage(p2).loginWith(env.vendorUsername, TEMP_PASSWORD);
      await expect(p2.getByText('Select Project')).toBeVisible();
      await ctx2.close();
    } finally {
      // Restore original password so other specs / reruns keep working.
      const ctx = await browser.newContext();
      const p = await ctx.newPage();
      await new LoginPage(p).loginAndSelectProject(env.vendorUsername, TEMP_PASSWORD);
      const restore = new SettingsPage(p);
      await restore.open();
      await restore.openChangePassword();
      await restore.submitChangePassword(TEMP_PASSWORD, env.vendorPassword);
      await expect(p.getByText('Password updated')).toBeVisible();
      await ctx.close();
    }
  });
});
