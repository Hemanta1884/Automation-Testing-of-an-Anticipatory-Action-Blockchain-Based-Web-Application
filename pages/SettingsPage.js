class SettingsPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('/tabs/settings', { waitUntil: 'domcontentloaded' });
    await this.page.getByText('Settings', { exact: true }).first().waitFor();
  }

  async openProfile() {
    await this.page.getByText('Profile', { exact: true }).click();
  }

  async openTokenRedemption() {
    await this.page.getByText('Token Redemption', { exact: true }).click();
  }

  async openOrganization() {
    await this.page.getByText('Organization', { exact: true }).click();
  }

  async openChangeProject() {
    await this.page.getByText('Change Project', { exact: true }).click();
  }

  /** Opens the logout confirmation dialog. */
  async clickLogout() {
    await this.page.getByText('Logout', { exact: true }).first().click();
  }

  async confirmLogout() {
    await this.page.getByRole('button', { name: 'Confirm' }).click();
  }

  async cancelLogout() {
    await this.page.getByRole('button', { name: 'Cancel' }).click();
  }

  /** Full logout, landing back on the login page. */
  async logout() {
    await this.clickLogout();
    await this.confirmLogout();
  }
}

module.exports = { SettingsPage };
