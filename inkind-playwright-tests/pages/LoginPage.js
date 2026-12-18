const env = require('../config/env');
const { enterOrgCode } = require('../helpers/orgCode');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.errorText = page.getByText('Invalid credentials').first();
    this.invalidOrgText = page.getByText('Organization not found. Please check and try again.').first();
  }

  async open() {
    await this.page.goto('/landing', { waitUntil: 'domcontentloaded' });
  }

  async chooseUsernameLogin() {
    await this.page.getByText('Continue With Username').click();
  }

  async enterOrgCode(code = env.orgCode, opts) {
    await enterOrgCode(this.page, code, opts);
  }

  async submitCredentials(username, password) {
    await this.page.getByPlaceholder('Enter Username').last().fill(username);
    await this.page.getByPlaceholder('Enter Password').last().fill(password);
    await this.page.getByText('Sign In', { exact: true }).click();
  }

  /** landing -> username login -> org code -> credentials -> Dashboard (or error). */
  async loginWith(username, password, code = env.orgCode) {
    await this.open();
    await this.chooseUsernameLogin();
    await this.enterOrgCode(code);
    await this.page.getByPlaceholder('Enter Username').last().waitFor();
    await this.submitCredentials(username, password);
  }
}

module.exports = { LoginPage };
