# Version 2.6 — GitHub browser remediation closure

Date: 2026-12-03 (UTC)
Verified application commit: aec23fd73d12ee73a63b4eb9870f5d356fa887ef

## Evidence
- Baseline run #1: https://github.com/edubonke/Chillers-Punch/actions/runs/47042143438 — 158/170 browser assertions passed, 12 failed.
- Diagnostic run #2: https://github.com/edubonke/Chillers-Punch/actions/runs/47042464861 — same 12 failures; detailed axe and layout diagnostics available.
- Run #3 cancelled by superseding commit.
- Final run #4: https://github.com/edubonke/Chillers-Punch/actions/runs/47043020291 — success, 170/170 browser assertions passed, 0 failed; job 144035906723.

## Corrections
| Finding | Evidence | Correction | Commit | Retest |
|---|---|---|---|---|
| B01–B02, B04–B12 | axe label-content-name-mismatch on desktop/mobile home, products, four product detail pages, contact, stockists, privacy and 404 | Shared MotionControls.tsx accessible names include visible labels in all motion states | 8765d9030f1e7784b86a6bf78aebd220d3758465 | Pass |
| B03 | Contact route at 320px: 17px document overflow | ContactAndLegalPages.tsx single-column grid, min-width constraints, responsive padding, long text wrapping | aec23fd73d12ee73a63b4eb9870f5d356fa887ef | Pass |

Comparison of diagnostic commit 503edcdd04bc21eaaac0e89468350f954b1912bd and final application commit shows only these two source files modified. Acceptance script unchanged.

## Final CI
Dependency install, static source checks, TypeScript standard and strict targets, 21/21 logic tests, npm audit (0 reported vulnerabilities), production build, Chromium installation and 170/170 browser assertions all passed.

## Remaining limitations
Axe emitted incomplete color-contrast findings requiring manual review on desktop/mobile homepage, catalogue and four product detail routes. The automated pass is not WCAG certification. Screenshots were not uploaded because repository is public. Browser suite blocks external requests; external fonts and media not verified. Full visual review, manual accessibility/assistive technology testing, Lighthouse, field Core Web Vitals, brand/legal/asset approvals and deployment remain outstanding. No website deployment was performed. The 12-failure remediation gate is closed; version 2.7 may proceed with these limitations explicitly tracked.
