class SettingsPage {
  constructor(page) {
    this.page = page;
    // "Enter new password" matches both new + confirm fields by placeholder; use role+exact name.
    this.current = page.getByRole('textbox', { name: 'Enter current password', exact: true });
    this.next = page.getByRole('textbox', { name: 'Enter new password', exact: true });
    this.confirm = page.getByRole('textbox', { name: 'Re-enter new password', exact: true });
  }

  async open() {
    await this.page.goto('/settings');
  }

  async openChangePassword() {
    await this.page.getByText('Change Password', { exact: true }).first().click();
  }

  async submitChangePassword(current, next, confirm = next) {
    if (current !== null) await this.current.fill(current);
    if (next !== null) await this.next.fill(next);
    if (confirm !== null) await this.confirm.fill(confirm);
    await this.page.getByText('Update Password', { exact: true }).click();
  }

  async signOut() {
    await this.page.getByText('Sign Out', { exact: true }).first().click();
    await this.page.getByRole('dialog').getByText('Sign Out', { exact: true }).click();
    await this.page.waitForURL(/\/login/);
  }
}

module.exports = { SettingsPage };
