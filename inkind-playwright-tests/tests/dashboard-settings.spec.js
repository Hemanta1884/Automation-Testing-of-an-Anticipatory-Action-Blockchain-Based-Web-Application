const { test, expect } = require('@playwright/test');
const env = require('../config/env');
const { loginAsVendor } = require('../helpers/auth');
const { SettingsPage } = require('../pages/SettingsPage');

test.describe('Dashboard, tabs & settings (IVD / IVC / IVL / IVP / IVT / IVX)', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsVendor(page);
  });

  test('IVD-01 / IVD-02 / IVD-03 dashboard shows project, redeemed and today counters', async ({ page }) => {
    await expect(page.getByText('Dashboard', { exact: true }).first()).toBeVisible();
    await expect(page.getByText(env.project, { exact: true })).toBeVisible();
    await expect(page.getByText('Redeemed', { exact: true })).toBeVisible();
    await expect(page.getByText('Today', { exact: true })).toBeVisible();
    await expect(page.getByText('Recent Transactions')).toBeVisible();
  });

  test('IVD-05 empty dashboard shows an empty state without errors', async ({ page }) => {
    // qa_vendor_two has no redemptions on dev; if that ever changes this assertion is the signal.
    await expect(page.getByText('No data available...')).toBeVisible();
  });

  test('IVC-01 Charge Beneficiary tab offers phone search, QR scan and walk-in', async ({ page }) => {
    await page.getByRole('tab').nth(1).click();
    await expect(page).toHaveURL(/charge-beneficiary/);
    await expect(page.getByText('Charge Beneficiaries')).toBeVisible();
    await expect(page.getByText('Search Beneficiary')).toBeVisible();
    await expect(page.getByText('Scan QR Code', { exact: true })).toBeVisible();
    await expect(page.getByText('Charge Walk-In Beneficiary')).toBeVisible();
  });

  test('IVC-07 Search Beneficiary stays disabled until a phone number is entered', async ({ page }) => {
    await page.getByRole('tab').nth(1).click();
    await expect(page.getByRole('button', { name: 'Search Beneficiary' })).toBeDisabled();
  });

  test('IVL-05 Beneficiaries tab shows an empty state without errors', async ({ page }) => {
    await page.getByRole('tab').nth(2).click();
    await expect(page).toHaveURL(/tabs\/beneficiaries/);
    await expect(page.getByText('Beneficiaries List')).toBeVisible();
    await expect(page.getByText('No offline redemptions pending sync')).toBeVisible();
  });

  test('IVS-03 Sync Now with nothing pending raises no error', async ({ page }) => {
    await page.getByRole('tab').nth(2).click();
    await page.getByText('Sync Now').click();
    await expect(page.getByText('No offline redemptions pending sync')).toBeVisible();
    await expect(page).toHaveURL(/tabs\/beneficiaries/);
  });

  test('IVP-01 Settings tab lists all options', async ({ page }) => {
    await page.getByRole('tab').nth(3).click();
    await expect(page).toHaveURL(/tabs\/settings/);
    for (const label of ['Profile', 'Token Redemption', 'Organization', 'Change Project', 'App Version', 'Logout']) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
  });

  test('IVP-02 Profile shows the vendor name, phone, gender and wallet', async ({ page }) => {
    const settings = new SettingsPage(page);
    await settings.open();
    await settings.openProfile();
    await expect(page).toHaveURL(/settings\/profile/);
    await expect(page.getByText('QA Vendor Two')).toBeVisible();
    await expect(page.getByText('Phone', { exact: true })).toBeVisible();
    await expect(page.getByText('Gender', { exact: true })).toBeVisible();
    await expect(page.getByText('Wallet', { exact: true })).toBeVisible();
  });

  test('IVT-11 Token Redemption shows Available / Approved / Pending tabs and an empty state', async ({ page }) => {
    const settings = new SettingsPage(page);
    await settings.open();
    await settings.openTokenRedemption();
    await expect(page).toHaveURL(/vendor-voucher-redemption-details/);
    for (const label of ['Available', 'Approved', 'Pending']) {
      await expect(page.getByText(label, { exact: true })).toBeVisible();
    }
    await expect(page.getByText('No data available...')).toBeVisible();
  });

  test('IVX-01 Organization screen shows the project URL', async ({ page }) => {
    const settings = new SettingsPage(page);
    await settings.open();
    await settings.openOrganization();
    await expect(page).toHaveURL(/settings\/project/);
    await expect(page.getByText('PROJECT URL', { exact: false })).toBeVisible();
  });

  test('IVX-02 App Version is displayed', async ({ page }) => {
    const settings = new SettingsPage(page);
    await settings.open();
    await expect(page.getByText('App Version')).toBeVisible();
    await expect(page.getByText(/^v\d+\.\d+\.\d+/).first()).toBeVisible();
  });

  test('IVX-06 vendor with one project sees only that project in Change Project', async ({ page }) => {
    const settings = new SettingsPage(page);
    await settings.open();
    await settings.openChangeProject();
    await expect(page).toHaveURL(/select-project/);
    await expect(page.getByText(env.project, { exact: true }).first()).toBeVisible();
    await page.getByText('Cancel', { exact: true }).click();
    await expect(page).not.toHaveURL(/select-project/);
  });
});
