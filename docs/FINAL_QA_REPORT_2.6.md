# Chillers Universe 2.6 — Independent quality assurance

**Date:** 3 December 2026  
**Baseline:** Chillers_Universe_2.5_Continued_Project.zip  
**Disposition:** Source-level QA and remediation completed within the available environment. Full application verification blocked; not production-ready or independently certified for client presentation.

## Executed evidence

| Verification | Result |
|---|---|
| Actual source syntax transpilation (TypeScript 5.8.3) | 29 files, zero reported syntax diagnostics |
| Standalone logic tests | 21 passed, zero failed (previous 18 plus three regression tests) |
| Strict TypeScript check of dependency-free data, logic, image and motion modules | Passed (four modules) |
| Static source assertions | Passed, including 13 literal asset references and static new-tab external-link checks |
| Pillow image decoding | 21/21 files passed, including all eight derivative dimension/aspect-ratio checks |
| Original brand assets | 13/13 unchanged byte-for-byte against the 2.5 archive |
| Browser acceptance script syntax | Node syntax check passed; browser assertions not executed |
| Python verification script syntax | Compiled successfully |

The logic tests use actual source transpiled into temporary CommonJS files with the installed TypeScript compiler, then execute the actual test suite with Node. They do not mock React or substitute any runtime libraries. Contrast logic verifies paired flat colours; it is not proof of rendered contrast over decorative layers.

## Findings and corrections

| ID | Finding | Correction | Verification |
|---|---|---|---|
| QA01 | Route metadata and public compliance checks were case-sensitive/trailing-slash-sensitive while router paths are tolerant | Shared path normalisation; case-insensitive slug lookup; nested unknown routes classified as 404 | Logic-tested |
| QA02 | Mailto encoding can throw on a truncated UTF-16 surrogate; header control characters and non-CRLF line endings were insufficiently handled | Safe Unicode encoding, reject embedded ASCII header controls, normalise email body line endings | Logic-tested; actual mail client compatibility outstanding |
| QA03 | Mobile drawer dismissal can race route focus; desktop breakpoint listener could steal focus even without an open drawer | Layout-effect cleanup, guarded focus retry, breakpoint handler only while open, focus trap recapture | Source implemented; browser verification outstanding |
| QA04 | Rejection-screen heading focus was not included in focus trap navigation | Handle focus outside sequential controls | Source implemented; keyboard verification outstanding |
| QA05 | No explicit route render/load failure recovery | Stable route error boundary with reload/home options; reset on pathname change without keying/remounting the shell on ordinary navigation | Syntax inspected; browser failure injection outstanding |
| QA06 | Contact required fields not announced natively and browser autofill hints absent | Required attributes and name/email autocomplete | Source implemented; browser and assistive technology verification outstanding |
| QA07 | Long invalid product slugs could overflow | Allow long slug text to wrap | Source implemented; viewport verification outstanding |
| QA08 | Age reset could leave stale product metadata; no initial scroll position record for a history entry | Clear product-specific metadata on age reset and record initial scroll position | Source implemented; browser history verification outstanding |
| QA09 | Previous browser acceptance script had no axe scan, no transition contrast assertion, no runtime exception collection | Expanded suite and screenshot evidence, local origin preflight, 12 directed base-colour transition checks, reduced-motion and mobile focus checks | Syntax checked; unexecuted |
| QA10 | No reproducible independent fallback commands for offline logic and image verification | Added offline logic runner and image check scripts | Executed successfully |

## Remaining blockers and test attempts

- `curl` could not resolve registry.npmjs.org. `npm install --offline --no-audit --no-fund --fetch-retries=0` failed with ENOTCACHED for @tailwindcss/vite. No runtime packages were installed or replaced with substitutes.
- Standard `npm test`: tsx missing. `npm run lint` and `npm run lint:strict`: vite/client type definitions missing. `npm run build`: vite missing. Logs included.
- `npm run test:browser`: Playwright's Node package missing. Python Playwright and Chromium were present, but the separate local asset HTTP navigation was blocked by administrator policy. The local asset decoding results in this report are from Pillow, not a browser. No browser policy was bypassed.
- `npm audit --offline`: ENOLOCK; the export includes bun.lock rather than package-lock.json. Online dependency installation and vulnerability database access remain necessary. The package manifest and lock dependency versions were preserved; no dependency version changes were made without a working registry/build environment.
- Lighthouse, actual WCAG/axe scans, manual keyboard and assistive technology tests, full responsive/zoom testing, performance measurements, video delivery, font loading and browser integration testing have not been independently executed on 2.6. No invented scores or screenshots are included.
- Staging no-index remains intentional; a high production SEO Lighthouse score is inappropriate until approved indexing is enabled. No-index is not access control.
- No external plugin received the project; no public or private deployment, DNS change, email, or brand contact took place.

## Next verification gate

On a network-enabled development machine, use Node 22.12+ or compatible later LTS. Run `npm install`, `npm run check`, `npm audit`, then start `npm run preview -- --host 127.0.0.1 --port 4173`. Install optional Node Playwright (`npm install --no-save --package-lock=false playwright`, `npx playwright install chromium`) and run `npm run test:browser`. The generated qa-output folder contains browser results, violation details, and screenshots when the script actually runs. External requests are blocked for this functional suite, so test fonts/video and performance separately under approved conditions. Review all failed assertions and axe incomplete results manually, fix, and retest. Measure performance on actual desktop and mid-range mobile devices, then review visual motion and client-facing copy before advancing to 2.7/3.0.

Client approval, official brand guidelines, additional campaign imagery, verified product and retailer information, final legal/privacy review, authorised image use and an access-controlled staging host remain separate release conditions. No official Awwwards or Lighthouse score is claimed. Prior AI Studio reports are retained as historical records, not independently verified results for this version.
