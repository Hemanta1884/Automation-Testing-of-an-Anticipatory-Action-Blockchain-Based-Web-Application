/** Reads vendor auth keys that the CVA app stores in localStorage. */
const AUTH_KEYS = [
  'vendorAccessToken',
  'vendorSession',
  'projectUuid',
  'projectSettings',
  'active_organization',
  'organizationUrl',
  'lastUsedProjectId',
  'projectChainType',
];

async function readAuthKeys(page) {
  return page.evaluate((keys) => {
    const out = {};
    for (const k of keys) out[k] = window.localStorage.getItem(k);
    return out;
  }, AUTH_KEYS);
}

module.exports = { AUTH_KEYS, readAuthKeys };
