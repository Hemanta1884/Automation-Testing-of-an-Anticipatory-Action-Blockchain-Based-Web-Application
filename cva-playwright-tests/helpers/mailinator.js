const env = require('../config/env');

/**
 * Minimal Mailinator public-inbox reader.
 * Opens the inbox URL in its own page, clicks the newest message matching `subjectMatch`,
 * and returns the message body text (and any OTP-looking 4-8 digit code found in it).
 */
async function readLatestMessage(browserOrContext, { subjectMatch = /./, timeoutMs = 60_000 } = {}) {
  const context = browserOrContext.newContext ? await browserOrContext.newContext() : browserOrContext;
  const page = await context.newPage();
  const deadline = Date.now() + timeoutMs;
  let rowLocator;

  try {
    while (Date.now() < deadline) {
      await page.goto(env.mailinatorInboxUrl, { waitUntil: 'domcontentloaded' });
      // Skip the "From | Subject | Received" header row; message rows are the other <tr>s.
      rowLocator = page
        .locator('tr', { hasText: subjectMatch })
        .filter({ hasNotText: /^\s*From\s+Subject\s+Received\s*$/ })
        .first();
      if (await rowLocator.count()) break;
      await page.waitForTimeout(3000);
    }
    if (!rowLocator || !(await rowLocator.count())) {
      throw new Error(`No Mailinator message matching ${subjectMatch} arrived within ${timeoutMs}ms`);
    }
    await rowLocator.click();

    // Message body renders inside iframe#html_msg_body (confirmed on the live page).
    const frame = page.frameLocator('iframe#html_msg_body');
    const bodyText = await frame.locator('body').innerText({ timeout: 15_000 });
    const otpMatch = bodyText.match(/\b\d{4,8}\b/);
    return { bodyText, otp: otpMatch ? otpMatch[0] : null };
  } finally {
    await page.close();
  }
}

module.exports = { readLatestMessage };
