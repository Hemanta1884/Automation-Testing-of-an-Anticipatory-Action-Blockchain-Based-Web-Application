const env = require('../config/env');
const { enterOrgCode } = require('../helpers/orgCode');

class RegisterPage {
  constructor(page) {
    this.page = page;
  }

  async open(code = env.orgCode, opts) {
    await this.page.goto('/landing', { waitUntil: 'domcontentloaded' });
    await this.page.getByText('Register here').click();
    await enterOrgCode(this.page, code, opts);
  }

  /** Fills the registration form. Only `name`, `username`, `password`, `phone` are required. */
  async fill({ name, username, password, phone, projectArea, email }) {
    await this.page.getByPlaceholder('Enter Full Name').last().fill(name);
    await this.page.getByPlaceholder('Enter Username').last().fill(username);
    await this.page.getByPlaceholder('Enter Password').last().fill(password);
    if (phone) await this.page.getByPlaceholder('Phone Number').last().fill(phone);
    if (projectArea) await this.page.getByPlaceholder('Enter Project Area').last().fill(projectArea);
    if (email) await this.page.getByPlaceholder('Enter Email (Optional)').last().fill(email);
  }

  async submit() {
    await this.page.getByText('Submit', { exact: true }).click();
  }
}

module.exports = { RegisterPage };
