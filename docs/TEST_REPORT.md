# Independent test report — continuation 2.5

Executed in the local container on 2 December 2026.

| Check | Result |
|---|---|
| `node scripts/check-source.mjs` | Passed: 29 TypeScript files inspected and static assertions satisfied |
| TypeScript `transpileModule` syntax diagnostic pass (global TS 5.8.3) | 29 source files, 0 errors; not a full typecheck |
| Standalone TypeScript logic transpilation + `node --test` | 18 passed, 0 failed; full log `independent-logic-tests.txt` |
| Global `tsc --strict --noEmit --target ES2022 --moduleResolution bundler --module ESNext` on data, logic, productImages and motionTokens modules | Passed |
| `npm install --offline --no-audit --no-fund` | Blocked: ENOTCACHED for @tailwindcss/vite; registry DNS also unavailable |
| `npm run lint` | Blocked: missing vite/client declarations |
| `npm test` | Blocked: tsx unavailable |
| `npm run build` | Blocked: vite unavailable |
| Full strict check, browser acceptance, axe, Lighthouse, dependency audit, live deployment | Not executed; dependency install required |

The prior AI Studio reports describe its own earlier checks and are preserved for history. None of those claims is treated as independent evidence of the final modified implementation. Static assertions and logic tests do not establish browser layout, actual frame contrast, security, accessibility conformance or production readiness.

The optional local Playwright script (`scripts/browser-check.mjs`) is supplied for the next verification pass but has not itself been executed against the application. It does not contact the brand or transmit inquiries.

## Superseding version 2.6 verification

See `FINAL_QA_REPORT_2.6.md` for the latest executed checks and blockers. The 2.5 results above are historical.
