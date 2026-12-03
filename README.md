# Chillers Universe 2.6 — independent website concept

Independent QA continuation of the supplied 2.5 project. This is an unpublished client concept, not an approved official website.

## Local development

Use Node.js 22.12+ (22 LTS) or a compatible later LTS release.

```sh
npm install
npm run dev
```

No Gemini API key, backend, database, or email-service credential is required. Contact prepares a local email draft. The browser session stores age affirmation and motion preference.

## Verification

```sh
npm run audit:static
npm run lint
npm run lint:strict
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

In a separate terminal, optional browser acceptance testing against the local preview:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
npm run test:browser
```

Browser results are written to `qa-output/browser-results.json`. The expanded suite includes axe scans and screenshots, but was not executed in the 2.6 environment because dependencies and the local browser preview were blocked. It blocks external requests for repeatable local functional checks; use separate approved network-enabled tests for web fonts, video and performance. The latest independent evidence and exact blockers are in `docs/FINAL_QA_REPORT_2.6.md` and `docs/independent-logic-tests-2.6.txt`. The full project has not been independently built after these changes. Run `npm audit` after installing with npm and generating a package-lock.json. The bundled bun.lock is retained from the previous export; it has not been independently installed.

## Hosting

`vercel.json` provides a proposed SPA rewrite and preview security/no-index headers. It has not been deployed or validated on Vercel. Use access-controlled staging; robots and no-index tags are not security boundaries. The original brand site remains untouched.

Production approval, domain, URL migration, official content verification and legal sign-off must precede indexing. The sitemap generator requires an approved HTTPS origin and an explicit flag; it does not disable staging protections. See `docs/PRODUCTION_READINESS.md`.

## Offline verification fallback

```sh
# With TypeScript already available locally (or specify its installed module path):
npm run test:offline
# Optional: TYPESCRIPT_MODULE=/absolute/path/to/typescript npm run test:offline
# Requires Pillow installed in Python:
python scripts/asset-check.py
```

These checks do not replace the full build, browser tests or accessibility review.
