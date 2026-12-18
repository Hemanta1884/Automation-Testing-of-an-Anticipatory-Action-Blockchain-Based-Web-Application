const env = require('../config/env');

class RegisterPage {
  constructor(page) {
    this.page = page;
    this.fullName = page.getByPlaceholder('Enter your full name');
    this.username = page.getByPlaceholder('Choose a username');
    this.password = page.getByPlaceholder('Create a password');
    this.phone = page.getByPlaceholder('Enter phone number');
    this.projectArea = page.getByPlaceholder('e.g. Agriculture, Education, Healthcare');
    this.email = page.getByPlaceholder('Enter email address');
    this.createButton = page.getByText('Create Account', { exact: true }).last();
  }

  /** Registration starts at the org-code step (Select Organization), then shows the form. */
  async open(orgCode = env.orgCode) {
    await this.page.goto('/password-register');
    await this.page.getByText('Enter Code').click();
    await this.page.getByPlaceholder('e.g. mcn-01').fill(orgCode);
    await this.page.getByText('Submit', { exact: true }).click();
    await this.fullName.waitFor();
  }

  /** @param {{name:string, username:string, password:string, phone:string, email?:string, projectArea?:string}} d */
  async fill(d) {
    await this.fullName.fill(d.name);
    await this.username.fill(d.username);
    await this.password.fill(d.password);
    await this.phone.fill(d.phone);
    if (d.projectArea) await this.projectArea.fill(d.projectArea);
    if (d.email) await this.email.fill(d.email);
  }

  async submit() {
    await this.createButton.click();
  }
}

module.exports = { RegisterPage };
