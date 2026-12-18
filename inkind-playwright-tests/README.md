# Rahat Inkind Vendor App – Playwright Tests (JavaScript)

End-to-end tests for the Inkind Vendor App (`https://inkind-dev.rahat.io`), built with
`@playwright/test` and a Page Object Model, mirroring the sibling `cva-playwright-tests`
project. Test IDs map to the QA workbook sheet "Inkind Vendor App Test Cases" (`IVG-xx`,
`IVU-xx`, `IVR-xx`, `IVD-xx`, `IVC-xx`, `IVL-xx`, `IVS-xx`, `IVP-xx`, `IVT-xx`, `IVX-xx`, `IVZ-xx`).

## Prerequisites

- Node.js 18+
- An **admin-approved** vendor account (username + password) on the target environment

## Setup

```bash
npm install
npx playwright install chromium
copy .env.example .env
```

Edit `.env`:

| Variable | Purpose |
| --- | --- |
| `BASE_URL` | Inkind vendor app URL under test |
| `ORG_CODE` | Code typed on the "Enter Code" step (e.g. `dev`) |
| `VENDOR_USERNAME` / `VENDOR_PASSWORD` | Approved vendor used by login / dashboard / settings / session specs |
| `VENDOR_PROJECT` | Project shown on the Dashboard header |
| `ADMIN_URL`, `EMAIL`, `MAILINATOR_INBOX_URL` | Core admin cross-checks (optional, not used by the current specs) |

`.env` is git-ignored. Missing credentials fail fast with a clear error (see `config/env.js`).

> Windows PowerShell blocks `npm.ps1` on some machines. Use `cmd /c "npm test"` or run from Command Prompt.

## Run

```bash
npm test                                   # all specs, headless, Chromium
npm run test:headed                        # watch the browser
npm run test:ui                            # Playwright UI mode
npm run report                             # open last HTML report
npx playwright test tests/registration.spec.js   # single file
npx playwright test -g "IVU-01"                  # single test by title
```

Tests run serially (`workers: 1`): registration specs create disposable vendors and
several specs log in/out of the one shared approved vendor.

## Structure

```
config/env.js                 env loading + validation
helpers/orgCode.js            shared "Enter Code" step (handles two known flaky behaviours, see below)
helpers/auth.js               loginAsVendor() convenience used by dashboard/settings/session specs
helpers/data.js                disposable vendor/phone generators for registration specs
pages/                        Page Objects (LoginPage, RegisterPage, SettingsPage, DashboardPage)
tests/                        specs
playwright.config.js          runner config (baseURL, reporters, trace/video on failure)
MANUAL_CASES.md               every workbook ID that needs a human/device/admin and why
```

## Coverage (automated)

| Spec | Test IDs |
| --- | --- |
| `tests/landing-login.spec.js` | IVG-01, IVG-05/IVU-05, IVU-01, 02, 03, 04, 05, 06, 10 |
| `tests/registration.spec.js` | IVR-01, 02, 03, 05, 06, 17, 07, 18, 08b (extra), 23, 24, 26 |
| `tests/dashboard-settings.spec.js` | IVD-01, 02, 03, 05; IVC-01, 07; IVL-05; IVS-03; IVP-01, 02; IVT-11; IVX-01, 02, 06 |
| `tests/session.spec.js` | IVU-07, IVU-09, IVX-07, IVX-07a, IVX-08, IVZ-03 |

**177 workbook cases total.** Cases that need Google OAuth, a camera/QR, a real
beneficiary phone for OTP, offline network control, or Core-admin/super-admin action
are listed with reasons in `MANUAL_CASES.md` and are not scripted here.

## Known live-environment quirks (not bugs in the app, but in how it loads)

- **"Enter Code" toggle** (both login and registration, on `/select-organization`):
  the input field doesn't always render on the first click right after the page
  hydrates. `helpers/orgCode.js` retries the click up to 10 times.
- **Valid org-code submit** is occasionally answered with
  "Organization not found. Please check and try again." once, then accepted on
  immediate resubmission. `helpers/orgCode.js` retries the whole submit up to 5
  times when `expectValid: true` (the default). Negative-path tests pass
  `{ expectValid: false }` to assert the real error without masking it.
- Inkind's inputs are Ionic `ion-input` web components — each renders a shadow
  native `<input>` in addition to the visible one, so locators like
  `getByPlaceholder(...)` resolve to two elements. Always use `.last()` to target
  the real native input (see every Page Object).
