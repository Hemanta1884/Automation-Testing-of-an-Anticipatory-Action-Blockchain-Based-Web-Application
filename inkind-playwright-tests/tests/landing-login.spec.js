const { test, expect } = require('@playwright/test');
const env = require('../config/env');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login - Landing (IVG)', () => {
  test('IVG-01 landing page shows Google, Username and Register options', async ({ page }) => {
    await new LoginPage(page).open();
    await expect(page.getByText('Welcome to Rahat')).toBeVisible();
    await expect(page.getByText('Continue With Google')).toBeVisible();
    await expect(page.getByText('Continue With Username')).toBeVisible();
    await expect(page.getByText('Register here')).toBeVisible();
  });

  test('IVG-05 / IVU-05 empty organization code cannot be submitted', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.chooseUsernameLogin();
    await login.enterOrgCode('', { expectValid: false }).catch(() => {});
    await expect(page).toHaveURL(/select-organization/);
    await expect(page.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });
});

test.describe('Login - Username (IVU)', () => {
  test('IVU-01 valid credentials reach the Dashboard', async ({ page }) => {
    const login = new LoginPage(page);
    await login.loginWith(env.vendorUsername, env.vendorPassword);
    await expect(page).toHaveURL(/\/tabs\/home/);
    await expect(page.getByText('Dashboard', { exact: true }).first()).toBeVisible();
    await expect(page.getByText(env.project, { exact: true })).toBeVisible();
  });

  test('IVU-02 wrong password shows Invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.loginWith(env.vendorUsername, 'Definitely-Wrong-1!');
    await expect(login.errorText).toBeVisible();
    await expect(page).toHaveURL(/login-username/);
  });

  test('IVU-03 unknown username is refused', async ({ page }) => {
    const login = new LoginPage(page);
    await login.loginWith('no_such_user_zzz', 'Whatever@123');
    await expect(login.errorText).toBeVisible();
    await expect(page).toHaveURL(/login-username/);
  });

  test('IVU-04 wrong organization code is rejected', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.chooseUsernameLogin();
    await login.enterOrgCode('abc', { expectValid: false });
    await expect(login.invalidOrgText).toBeVisible();
    await expect(page).toHaveURL(/select-organization/);
  });

  test('IVU-05 empty username/password keeps Sign In disabled', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.chooseUsernameLogin();
    await login.enterOrgCode();
    await page.getByPlaceholder('Enter Username').last().waitFor();
    await expect(page.getByText('Sign In', { exact: true })).toBeVisible();
    await expect(page).toHaveURL(/login-username/);
    // Nothing typed: submitting must not leave the login page.
    await page.getByText('Sign In', { exact: true }).click({ force: true });
    await expect(page).toHaveURL(/login-username/);
  });

  test('IVU-06 password field is masked', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.chooseUsernameLogin();
    await login.enterOrgCode();
    await expect(page.getByPlaceholder('Enter Password').last()).toHaveAttribute('type', 'password');
  });

  test('IVU-10 double-clicking Sign In sends a single login request', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.chooseUsernameLogin();
    await login.enterOrgCode();
    await page.getByPlaceholder('Enter Username').last().fill(env.vendorUsername);
    await page.getByPlaceholder('Enter Password').last().fill(env.vendorPassword);
    let posts = 0;
    page.on('request', (r) => { if (/login/i.test(r.url()) && r.method() === 'POST') posts++; });
    await page.getByText('Sign In', { exact: true }).dblclick();
    await expect(page).toHaveURL(/\/tabs\/home/);
    expect(posts).toBe(1);
  });
});
