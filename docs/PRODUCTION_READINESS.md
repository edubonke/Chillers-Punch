# 2.5 engineering / release gates

**Status: continued source implementation; not independently production-built or approved for launch.**

| Area | Implementation | Remaining gate |
|---|---|---|
| Runtime dependencies | Removed unused direct Gemini, Express, dotenv and related unused development dependencies. Preserved current React/Vite/Motion versions; updated Bun workspace entries, retained original resolution graph. | Install from registry, regenerate/validate lockfile with chosen package manager; audit dependency tree. |
| TypeScript | Added strict validation config and command; pure modules pass global compiler strict check. | Full strict typecheck with real React/Motion/Vite declarations; resolve errors before making strict default. |
| Routing | SPA rewrite configuration and existing client 404 retained. | Test deployment deep links and static assets; configure real HTTP 404 and legacy URL redirects if hosting permits. |
| SEO | Page-specific title, description, OG/Twitter image, no-index staging defaults, explicit production sitemap generator. | Confirm canonical domain, prerender/server-render share metadata where necessary, remove staging restrictions only after approval. |
| Performance | Eight WebP responsive derivatives, actual intrinsic dimensions, retained route splitting, unified pause. | Build bundle analysis, Lighthouse, network throttling, field Core Web Vitals and device tests. |
| Fonts | Existing Google font request retained to preserve typography. | Obtain authorised local webfont files/licences; test layout. Privacy notice accurately discloses external requests. |
| Security | Preview header configuration, no secrets required, client validation bounds, unused public AI Studio prompt removed. | Validate deployment headers, review CSP in report-only mode before enforcement, dependency scanning, secure hosting and access controls. |
| Contact | Local email draft only; no fake success, max field lengths. | Confirm contact and recipient; authorised server endpoint, rate limiting, privacy review only if required. |
| Retail | One source-supported South African Boxer listing; 13 other candidate entries not surfaced. | Confirm current partners and exact region relationships with brand; confirm branch inventory separately. |
| Content | Official product images preserved, Instagram destination sourced from official website. | Verify product specifications, campaign rights, media captions and all contact/social destinations. |
| Legal | Draft privacy notice accurately describes prototype behaviour; footer identifies independent concept. | Brand-approved legal policy, responsible marketing review, data controller details, approval of age affirmation and campaign content. |
| Release | No publishing performed. | Independent full build/browser tests, final client approval and production deployment authorisation. |

## Sitemap and launch

Only after an approved production origin is supplied, run `npm run sitemap:generate -- https://approved-domain.example --approved-production` with the real origin. The command generates XML but deliberately leaves robots.txt, HTML robots meta and X-Robots-Tag unchanged. Set canonical URLs, update robots.txt with the approved sitemap, remove no-index directives, verify old WordPress URLs and configure 301 redirects as part of the authorised migration. Do not alter the existing website or DNS beforehand. A client-only 404 view does not establish an HTTP 404 status.

## External evidence checked 2 December 2026

- https://chillerspunch.com/home/ — alcoholic range, non-alcoholic product and a Boxer nationwide availability post. The homepage links to `https://www.instagram.com/chillerspunch/`; the Instagram account itself could not be opened, so this verifies link provenance only.
- https://chillerspunch.com/where-to-buy/ — country headings and retailer logos presented graphically; exact imported retailer-country associations remain unverified.

No official legal approval, asset licence, branch stock, external email sending, or live deployment was established.

## 2.6 QA gate

Source-level QA has been extended and additional corrections applied. Full dependency install, build, browser tests, security scan, Lighthouse and release approval remain outstanding. See `FINAL_QA_REPORT_2.6.md` before any client demo or production release.
