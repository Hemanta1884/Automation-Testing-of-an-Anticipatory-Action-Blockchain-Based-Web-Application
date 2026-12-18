const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');

// Each run registers a NEW disposable vendor on the dev environment (it stays "Pending" in Core admin).
const uniq = () => Date.now().toString().slice(-8);
const phone = () => '98' + String(Math.floor(Math.random() * 1e8)).padStart(8, '0');

function vendor(extra = {}) {
  const id = uniq();
  return { name: `QA Auto ${id}`, username: `qa_auto_${id}`, password: 'Qatest@123', phone: phone(), ...extra };
}

test.describe('Registration (CVR)', () => {
  test('CVR-06 / CVR-17 register with required fields only (email optional)', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor());
    await reg.submit();
    await expect(page).toHaveURL(/pending-approval/);
  });

  test('CVR-24 pending vendor cannot open protected pages', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor());
    await reg.submit();
    await expect(page).toHaveURL(/pending-approval/);
    for (const route of ['/', '/settings', '/beneficiaries']) {
      await page.goto(route);
      await expect(page).toHaveURL(/pending-approval/);
    }
  });

  test('CVR-26 pending page stays until the vendor is assigned', async ({ page }) => {
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor());
    await reg.submit();
    await page.getByText('Check Approval Status').click();
    await expect(page.getByText('Not approved yet')).toBeVisible();
    await expect(page).toHaveURL(/pending-approval/);
  });

  // KNOWN BUG (CVR-18): "abc@" is accepted. test.fail() = the run is green while the bug exists
  // and turns RED as soon as the app is fixed, which is the signal to remove this marker.
  test('CVR-18 invalid email format is rejected', async ({ page }) => {
    test.fail(true, 'Known bug CVR-18: malformed email "abc@" is accepted on registration');
    const reg = new RegisterPage(page);
    await reg.open();
    await reg.fill(vendor({ email: 'abc@' }));
    await reg.submit();
    await expect(page).not.toHaveURL(/pending-approval/);
  });
});
