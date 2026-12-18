class DashboardPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByText('Dashboard', { exact: true }).first();
    this.redeemedLabel = page.getByText('Redeemed', { exact: true });
    this.todayLabel = page.getByText('Today', { exact: true });
  }

  async goto() {
    await this.page.goto('/tabs/home', { waitUntil: 'domcontentloaded' });
  }

  tab(name) {
    // Bottom tab bar: Home, Charge Beneficiary, Beneficiaries, Settings.
    return this.page.getByRole('tab').nth(name);
  }
}

module.exports = { DashboardPage };
