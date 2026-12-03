# Version 2.9 — Experience and compatibility verification

## Verified baseline
Run #31 https://github.com/edubonke/Chillers-Punch/actions/runs/47096483961 published commit 6062fba9f47c38bab92f49c01637c46d46d57fa1 successfully. 21 logic, 195 root-host browser, 197 Pages-host browser assertions passed (413 executions, not unique cases). The prior transient CTA contrast failure was not reproduced in the expanded transition suite. npm audit reported no vulnerabilities. Lighthouse 13.7 simulated mobile: age gate 100/100/100, LCP 1.39s, CLS 0.019, TBT 8ms; eligible homepage 99/100/100, LCP 1.05s, CLS 0, TBT 142ms.

## New release gate
scripts/compatibility-check.mjs executes a focused suite on Chromium, Firefox and WebKit under local static Pages hosting. The existing suites remain unchanged. Checks include age-gate keyboard containment and rejection persistence, direct navigation and reload status for all routes, four flavour states and image decoding, catalogue controls, local synthetic mailto draft (never opened or sent), click-to-load media iframe creation/unload with external network blocked, mobile drawer and focus, four CSS viewport widths, axe scans and reduced motion. Expected 18 assertions per engine, 54 additional executions; actual results must be read from GitHub logs. CI commit 75cf976c3c83331dca9484c38fd8f2e2e8776203 makes this gate mandatory before publication. No pass claimed before the run completes.

## Manual review remains open
Playwright WebKit is not a test of retail Safari on macOS/iOS; Firefox and Chromium are automated Linux builds. Viewport reflow is not actual browser zoom or a physical device test. Screen-reader testing, real-device Safari/Android, 200% and 400% browser zoom, forced colors, visual contrast on graphical backgrounds and actual third-party fonts/media availability are still required. Axe incomplete results are reported, not treated as certification. External services are blocked for deterministic tests. The demo remains public and unofficial; noindex is not access control. Commercial use and asset rights require brand-owner authorisation.

## Presentation gate
After the new compatibility run succeeds, inspect the published site, record manual review limitations, and prepare client presentation materials. Do not represent the concept as an official release. No pricing, proposals or client contact sent by this change.
