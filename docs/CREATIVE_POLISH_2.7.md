# Version 2.7 — Creative polish and experience verification

## Baseline
Version 2.6 verified 21 logic tests and 170 browser assertions. See GITHUB_BROWSER_QA_CLOSURE_2.6.md. Baseline application commit aec23fd73d12ee73a63b4eb9870f5d356fa887ef.

## Implemented refinements
- SignatureHero: stable solid brand-colour backing for headline, product copy, actions and ledger strips; refine desktop heading scale and width, foreground stacking, responsive text wrapping and 44px flavour controls. Preserve product assets and live backgrounds.
- FlavourExplorer and ProductDetailPage: opaque brand-colour editorial ink fields under essential text, full-opacity spec labels, solid secondary actions. Preserve semantic flavour switching, product routing and existing motion policy.
- ProductsPage: stable product stamps and catalogue status.
- ProductDiscoverySection: darker hover ink on the paper surface, stable flagship ledgers and responsive wrapping.
- SipNChillSection: opaque background behind privacy notice.
- No product assets, brand claims, age-gate logic or legal copy changed.

## Verification
Commit under test: cc87febfc6f63e6d69ad7dab6e2ae58fca284560.
Run #13: https://github.com/edubonke/Chillers-Punch/actions/runs/47071761558.
All original 170 browser assertions retained. Added 18 scoped computed contrast checks covering four homepage flavour states and four product detail routes plus the catalogue at 390px and 1440px, with intermediate homepage samples. The minimum is 4.5:1 for text within designated opaque fields. Computed-colour checks are not an assessment of occlusion, rendered pixels, all interaction states or assistive technology.
Lighthouse local lab measurements are separated into fresh age-gate and session-preserving eligible-homepage mobile scenarios. Eligible state is established using the actual age-affirmation UI; no bypass introduced. SEO category intentionally excluded because staging is noindex. Lab results are not field INP or other field Core Web Vitals.

## Remaining gates
- Review run #13 and correct any new regression; no pass claimed while the job runs.
- Inspect actual screenshots and motion recordings using access-controlled evidence. Public repository does not upload QA screenshots or reports.
- Review axe incomplete findings manually and conduct keyboard/assistive technology, zoom, cross-browser and real-device checks.
- Establish and review lab performance baseline; actual production field metrics require real traffic and an approved deployment.
- Verify authorised media, assets, product claims and legal/privacy text before client or production release.
- Keep the concept unpublished. No website deployment is configured by this change.

The package version remains 2.6.0 until the 2.7 acceptance gate is closed.
