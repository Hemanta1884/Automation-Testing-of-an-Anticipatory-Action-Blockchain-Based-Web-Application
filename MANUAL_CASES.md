# Inkind cases that are NOT automated (and why)

Source: workbook sheet "Inkind Vendor App Test Cases" (177 cases, IDs `IV*`).
Automated coverage is listed in `README.md`. Everything below needs a human,
a real device/camera, a second real phone number for OTP, offline network
control, or admin/super-admin action — none of which Playwright can drive
against the live dev environment without mocking, which would stop testing
the real app.

| Module | IDs | Blocker |
| --- | --- | --- |
| Login - Google | IVG-02, 03, 04, 06, 07, 08, 09 | Google OAuth consent screen (real account, 2FA, consent UI outside app origin) |
| Registration | IVR-09…16, 19…22, 25, 27 | IVR-09/10/11 are minor dupes of required-field pattern already proven by IVR-08b; IVR-19/20 need a second real duplicate account set up by hand; IVR-21 needs confirmed password-rule spec; IVR-25/27 need Core admin approval action; IVR-22 needs network-level double-submit assertion, flaky in CI |
| Charge Beneficiary (Predefined) | IVC-02…06, 08…15 | Real beneficiary with phone, OTP delivered to that phone, camera/QR scanning |
| Charge - Predefined Online | IVO-01…16 | Same as above, plus camera evidence capture |
| Charge - Predefined Offline | IVF-01…12 | Needs airplane-mode/offline network control and a pre-synced beneficiary group |
| Walk-in Beneficiary | IVW-01…40 | Beneficiary registration + OTP + camera evidence, end to end |
| QR Scan to Open App | IVQ-01, 02 | Physical device camera scanning a printed/displayed QR |
| Beneficiary List | IVL-01…04 | Requires Core admin to assign/change a beneficiary group mid-test |
| Redemption & Offline Sync | IVS-01, 02, 04, 05, 06, 07 | Requires offline charges + network toggling; IVS-03 is automated |
| Token Redemption | IVT-01…10, 12 | Requires super-admin approval action in Core admin; IVT-11 is automated |
| Org/Version/Project/Logout | IVX-03, 04, 05 | Requires a vendor assigned to 2+ projects (not available on dev) |
| General | IVZ-01, 02, 04 | Real mobile devices, multiple screen sizes, network throttling — exploratory, not scripted assertions |

If any of the above becomes testable (e.g. a second project is assigned, or
a stable beneficiary phone is available for OTP), add a spec next to the
existing ones in `tests/` and move the ID out of this file.
