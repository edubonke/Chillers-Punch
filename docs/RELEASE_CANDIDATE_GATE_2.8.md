# Release candidate review gate — version 2.8

This is an internal Kubhexa Digital checklist for the independent Chillers Punch demonstration. It does not constitute approval or a claim of legal/WCAG compliance. Do not send a proposal or represent the site as official without authorisation.

## Technical release history
- Published baseline: e31426de0a13cb5f7cbadd9afd3fc84071a652c3, run #26 https://github.com/edubonke/Chillers-Punch/actions/runs/47093211419. 407/407 assertions passed across logic and both hosting modes.
- Run #28 https://github.com/edubonke/Chillers-Punch/actions/runs/47095544513: 21 logic, 193 standard-browser and 194/195 Pages-host assertions passed. Pages deployment skipped. At 1440px during the ice-citrus-twist flavour change, the Where to Buy and Find Stockists controls measured 3.628:1 at the intermediate sample; threshold 4.5:1.
- Corrections c9b6aa81a08b697ac95ef1e49770498f7629bef2 and 89da6f5e85e245585e18d2f8d6fdf110d9bb32df eliminate foreground/background interpolation on these two themed controls while retaining border/transform feedback.
- Test commit 6062fba9f47c38bab92f49c01637c46d46d57fa1 adds two assertions per host: all 12 directed flavour changes at each of 390px and 1440px, computed transition property checks and repeated protected-text contrast samples. Expected 21+195+197=413 scheduled assertions. These are repeated host scenarios, not unique test cases. Results pending at authoring.
- Successful retest, Pages publication and post-publication heading/contrast smoke inspection are required to close this defect.

## Review checklist and ownership
| Gate | Evidence required | Responsible reviewer | Status |
|---|---|---|---|
| Automated regression | All latest run assertions pass and deployment succeeds | Development/QA | Pending latest run |
| Visual review | All four flavour hero states, catalogue, product pages, mobile, short desktop; no unintended focus boxes or clipping | Design/QA | Pending final live retest |
| Accessibility | Manual contrast of axe-incomplete nodes, keyboard, screen reader, 200%/400% zoom/reflow, reduced motion and forced-colors | Accessibility reviewer | Outstanding |
| Compatibility | Real iOS/Android and Safari/Firefox; direct links and asset loading | QA | Outstanding |
| External media and fonts | Availability, privacy disclosures, click-to-load video, caption availability | QA/content owner | Outstanding |
| Content accuracy | Brand owner confirms all product facts, caffeine information, retailer locations, campaign history, media links and contacts | Brand owner | Outstanding |
| Rights and compliance | Permission for marks/assets, age-affirmation and responsible advertising review, privacy notice and responsible party | Brand owner/legal reviewer | Outstanding |
| Client demo review | Review link, design rationale, known limits, requested changes and written approval | Kubhexa Digital/client | Not yet completed |
| Commercial launch | Approved host/domain, monitoring, rollback, legal sign-off and release approval | Brand owner/development | Not authorised |

## Presentation scope
Show the age gate, distinct flavour worlds, catalogue filters, product detail and navigation, stockist information, media opt-in, mobile layout and local email draft workflow. Do not send real inquiries or make purchases during demonstration. Show observed engineering and lab results with their limitations; do not market automated results as accessibility certification. The site is publicly reachable as an independent concept, noindex is not authentication, and no approved commercial release is implied.

The prior validated build remains live until a newer verified build is published. The release readiness gate is open.
