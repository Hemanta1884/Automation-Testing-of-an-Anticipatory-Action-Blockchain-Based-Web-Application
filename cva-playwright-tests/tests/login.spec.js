const { test, expect } = require('@playwright/test');
const env = require('../config/env');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login - Username (CVU)', () => {
  test('CVU-01 valid credentials reach Select Project', async ({ page }) => {
    const login = new LoginPage(page);
    await login.loginWith(env.vendorUsername, env.vendorPassword);
    await expect(page.getByText('Select Project')).toBeVisible();
    await expect(page.getByText(env.project, { exact: true })).toBeVisible();
  });

  test('CVU-02 wrong password shows Invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    const [resp] = await Promise.all([
      page.waitForResponse((r) => /login/i.test(r.url()) && r.request().method() === 'POST'),
      login.loginWith(env.vendorUsername, 'Definitely-Wrong-1!'),
    ]);
    expect(resp.status()).toBe(401);
    await expect(login.errorText).toBeVisible();
    await expect(page).toHaveURL(/password-login/);
  });

  test('CVU-06 password field is masked', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.enterOrgCode();
    await expect(page.getByPlaceholder('Your password')).toHaveAttribute('type', 'password');
  });

  test('CVU-10 double-clicking Continue sends a single login request', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.enterOrgCode();
    await page.getByPlaceholder('Your username').fill(env.vendorUsername);
    await page.getByPlaceholder('Your password').fill(env.vendorPassword);
    let posts = 0;
    page.on('request', (r) => { if (/login/i.test(r.url()) && r.method() === 'POST') posts++; });
    await page.getByText('Continue →').dblclick();
    await expect(page.getByText('Select Project')).toBeVisible();
    expect(posts).toBe(1);
  });
});
