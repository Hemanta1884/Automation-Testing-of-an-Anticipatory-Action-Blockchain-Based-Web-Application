require('dotenv').config();

function required(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var ${name}. Copy .env.example to .env and fill it in.`);
  return v;
}

module.exports = {
  baseUrl: process.env.BASE_URL || 'https://vendor-cva-dev.rahat.io',
  adminUrl: process.env.ADMIN_URL || 'https://aa-dev.rahat.io',
  orgCode: process.env.ORG_CODE || 'dev',
  project: process.env.VENDOR_PROJECT || 'AA with GNOSIS',
  email: process.env.EMAIL || '',
  mailinatorInboxUrl: process.env.MAILINATOR_INBOX_URL || '',
  // Lazy getters so specs that don't need credentials still load.
  get vendorUsername() { return required('VENDOR_USERNAME'); },
  get vendorPassword() { return required('VENDOR_PASSWORD'); },
};
