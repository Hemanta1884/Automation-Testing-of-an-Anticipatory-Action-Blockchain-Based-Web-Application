const env = require('../config/env');
const { LoginPage } = require('../pages/LoginPage');

/** Logs the approved vendor in and waits for the Dashboard. */
async function loginAsVendor(page) {
  const login = new LoginPage(page);
  await login.loginWith(env.vendorUsername, env.vendorPassword);
  await page.waitForURL(/\/tabs\/home/);
  await page.getByText('Dashboard', { exact: true }).first().waitFor();
}

module.exports = { loginAsVendor };
