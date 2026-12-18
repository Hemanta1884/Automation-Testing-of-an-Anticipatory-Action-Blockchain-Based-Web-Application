/**
 * Org-code step on /select-organization (shared by login and registration).
 *
 * Two flaky behaviours observed live on the dev build:
 *  1. The "Enter Code" toggle sometimes needs a second click before the input shows.
 *  2. Submitting a VALID code is sometimes answered with "Organization not found"
 *     once, and succeeds when submitted again.
 *
 * So for a valid code (`expectValid: true`, the default) we retry until the URL leaves
 * /select-organization. For negative tests pass `expectValid: false`: a single submit,
 * no retry, so the real error message can be asserted.
 */
async function enterOrgCode(page, code, { expectValid = true } = {}) {
  const input = page.getByPlaceholder('Enter code (e.g. mcn-01)').last();

  let visible = false;
  for (let i = 0; i < 10 && !visible; i++) {
    await page.getByText('Enter Code', { exact: true }).click();
    visible = await input.waitFor({ timeout: 1500 }).then(() => true).catch(() => false);
  }
  if (!visible) throw new Error('Organization Code input never appeared after clicking "Enter Code"');

  const attempts = expectValid ? 5 : 1;
  for (let i = 0; i < attempts; i++) {
    await input.fill('');
    await input.fill(code);
    await page.getByRole('button', { name: 'Submit' }).click();
    if (!expectValid) return;
    const moved = await page
      .waitForURL((u) => !/select-organization/.test(u.pathname), { timeout: 4000 })
      .then(() => true)
      .catch(() => false);
    if (moved) return;
  }
  throw new Error(`Organization code "${code}" was not accepted after ${attempts} attempts`);
}

module.exports = { enterOrgCode };
