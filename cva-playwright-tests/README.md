# CVA Vendor App – Playwright Tests (JavaScript)

End-to-end tests for the CVA Vendor App (`https://vendor-cva-dev.rahat.io`), built with
`@playwright/test` and a Page Object Model. Test IDs map 1:1 to the QA workbook
(`CVA Vendor App Test Cases`), e.g. `CVP-03`, `CVR-18`.

## Prerequisites

- Node.js 18+
- An **admin-approved** vendor account (username + password) on the target environment

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env        # Windows: copy .env.example .env
```

Edit `.env`:

| Variable | Purpose |
| --- | --- |
| `BASE_URL` | Vendor app URL under test |
| `ADMIN_URL` | Core admin app URL |
| `ORG_CODE` | Code typed on the "Enter Code" step (e.g. `dev`) |
| `VENDOR_USERNAME` / `VENDOR_PASSWORD` | Approved vendor used by login / change-password / session specs |
| `VENDOR_PROJECT` | Project chosen on "Select Project" |
| `EMAIL` | Admin login email |
| `MAILINATOR_INBOX_URL` | Public Mailinator inbox that receives the admin OTP |

`.env` is git-ignored. Missing credentials fail fast with a clear error (see `config/env.js`).

> Windows PowerShell blocks `npm.ps1` on some machines. Use `cmd /c "npm test"` or run from Command Prompt.

## Run

```bash
npm test                  # all specs, headless, Chromium
npm run test:headed       # watch the browser
npm run test:ui           # Playwright UI mode
npm run test:debug        # step-through debugger
npm run report            # open last HTML report
npx playwright test tests/login.spec.js            # single file
npx playwright test --project=mobile               # session spec on Pixel 7
```

Tests run serially (`workers: 1`) because they share one vendor account and the
change-password spec temporarily mutates its password (it restores it in a `finally`).

## Structure

```
config/env.js          env loading + validation
pages/                 Page Objects (LoginPage, SettingsPage, RegisterPage)
helpers/storage.js     localStorage auth-key inspection
helpers/mailinator.js  read latest Mailinator message / OTP (see note below)
tests/                 specs
playwright.config.js   runner config (baseURL, reporters, trace/video on failure)
```

## Coverage

| Spec | Test IDs |
| --- | --- |
| `tests/login.spec.js` | CVU-01, 02, 06, 10 |
| `tests/change-password.spec.js` | CVP-01 … CVP-09 |
| `tests/session.spec.js` | CVU-07, CVU-09, CVS-01, 01b, 02, 03 |
| `tests/registration.spec.js` | CVR-06, 17, 18 (known bug, `test.fail`), 24, 26 |

Registration specs create a new **Pending** vendor on every run; clean them up in Core admin if needed.

`CVR-18` is annotated `test.fail()`: it passes while the bug exists and goes red when the app is fixed – remove the annotation then.

## Mailinator helper

`helpers/mailinator.js` opens `MAILINATOR_INBOX_URL` and returns `{ bodyText, otp }` of the newest
matching message, for admin OTP flows:

```js
const { readLatestMessage } = require('../helpers/mailinator');
const { otp } = await readLatestMessage(browser, { subjectMatch: /otp|verification/i });
```

## Debugging failures

Traces, screenshots and videos are kept only for failed tests under `test-results/`.
Open a trace with `npx playwright show-trace test-results/<test>/trace.zip`.
