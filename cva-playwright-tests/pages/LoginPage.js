const env = require('../config/env');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.errorText = page.getByText('Invalid credentials').first();
  }

  async open() {
    await this.page.goto('/password-login', { waitUntil: 'domcontentloaded' });
  }

  async enterOrgCode(code = env.orgCode) {
    // The "Enter Code" toggle is flaky right after hydration: the first click
    // sometimes doesn't reveal the Organization Code input, so retry the click
    // a few times until it actually appears.
    const input = this.page.getByPlaceholder('e.g. mcn-01');
    let visible = false;
    for (let i = 0; i < 10 && !visible; i++) {
      await this.page.getByText('Enter Code').click();
      visible = await input
        .waitFor({ timeout: 1500 })
        .then(() => true)
        .catch(() => false);
    }
    if (!visible) {
      throw new Error('Organization Code input never appeared after clicking "Enter Code"');
    }
    await input.fill(code);
    await this.page.getByText('Submit', { exact: true }).click();
    await this.page.getByPlaceholder('Your username').waitFor();
  }

  async submitCredentials(username, password) {
    await this.page.getByPlaceholder('Your username').fill(username);
    await this.page.getByPlaceholder('Your password').fill(password);
    await this.page.getByText('Continue →').click();
  }

  /** Org code + credentials; stops at Select Project (or error). */
  async loginWith(username, password) {
    await this.open();
    await this.enterOrgCode();
    await this.submitCredentials(username, password);
  }

  /** Full login ending on Home. */
  async loginAndSelectProject(username, password, project = env.project) {
    await this.loginWith(username, password);
    await this.page.getByText(project, { exact: true }).click();
    await this.page.getByText('Confirm', { exact: true }).click();
    await this.page.waitForURL(/\/$/);
  }
}

module.exports = { LoginPage };
