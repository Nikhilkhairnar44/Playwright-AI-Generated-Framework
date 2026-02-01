# Playwright Cucumber Framework ✅

This repository is a minimal Playwright + Cucumber (Cucumber-js) framework scaffold written in TypeScript.

---

## 🔍 Quick status
- I ran the full test suite locally: **2 scenarios, 3 steps — all passed** ✅
- Browser binaries were installed with `npx playwright install` and UI tests run in **headed** mode successfully via `npm run test:ui:headed`.

---

## 🚀 Getting started
**Prerequisites**
- Node.js (>=16) and npm

Install dependencies:

```bash
npm install
```

Install Playwright browsers (required for UI tests):

```bash
npx playwright install
```

**Environment**
Create a `.env` file in the repository root (or set environment variables) with the following keys:

- `BASE_URL` — base URL for UI/API tests (e.g., `https://the-internet.herokuapp.com`)
- `BROWSER` — `chromium`, `firefox`, or `webkit` (defaults to `chromium`)
- `HEADLESS` — `true` or `false`
- `PARALLEL` — number of parallel workers (used by Cucumber parallel execution)

Example `.env`:

```dotenv
BASE_URL=https://the-internet.herokuapp.com
BROWSER=chromium
HEADLESS=true
PARALLEL=4
```

**Run tests**
- All features:
```bash
npm test
```
- UI-only features:
```bash
npm run test:ui
```
- UI (headed) — useful for debugging on Windows (uses `cross-env`):
```bash
npm run test:ui:headed
```
- API-only features:
```bash
npm run test:api
```
- Smoke tests:
```bash
npm run test:smoke
```

**Allure reporting**
- Generate & open Allure report after running tests:
```bash
npm run allure:generate
npm run allure:open
```

---

## 🗂️ Project structure & file-by-file explanation
Below is a breakdown of the important files and folders and what they contain.

- `package.json` — project metadata and **npm scripts**. Important scripts:
  - `test` — runs `cucumber-js` for all features
  - `test:ui` / `test:api` / `test:smoke`
  - `test:ui:headed` — (added) runs UI tests with `HEADLESS=false` using `cross-env` (works on Windows)
  - `allure:generate` / `allure:open`

- `cucumber.js` — Cucumber configuration (requires, formatters, parallel workers, tags). Example:
  - `require: ['steps/**/*.ts', 'hooks/**/*.ts']` ensures TypeScript step definitions and hooks are loaded
  - `parallel: 4` runs scenarios in parallel

- `.env` — environment variables consumed by `utils/env.ts` (BASE_URL, BROWSER, HEADLESS, PARALLEL).

- `playwright.config.ts` — Playwright Test configuration used for defaults such as `baseURL`, `headless`, `viewport`, `screenshot`, and `trace`. It pulls values from `utils/env.ts`.

- `hooks/hooks.ts` — Cucumber `Before` and `After` hooks. Responsibilities:
  - Launch browser (`chromium|firefox|webkit`) based on `BROWSER` env var
  - Create a `BrowserContext` with `baseURL` so `page.goto('/path')` works
  - Create `Page` and API `request` context
  - Attach screenshots to failing scenarios
  - Increased default timeout via `setDefaultTimeout(60 * 1000)` to avoid flaky navigation timeouts

- `utils/env.ts` — Loads `.env` (via `dotenv`) and exports a typed `env` object used across the framework:
```ts
export const env = {
  baseUrl: process.env.BASE_URL!,
  browser: process.env.BROWSER || 'chromium',
  headless: process.env.HEADLESS === 'true',
  parallel: Number(process.env.PARALLEL || 2)
};
```

- `utils/world.ts` — Defines `CustomWorld` that exposes `browser`, `context`, `page`, and `apiContext` to step definitions via Cucumber's world mechanism.

- `utils/apiClient.ts` — helper wrappers around Playwright `request` methods (used by API steps).

- `features/` — Gherkin `.feature` files. Organized into subfolders:
  - `features/ui/` — UI scenarios (e.g., `login.feature`)
  - `features/api/` — API scenarios (e.g., `health.feature`)

- `steps/` — Step definition implementations invoked by feature files:
  - `steps/ui/` — UI step files using `pages/` objects and `this.page`
  - `steps/api/` — API step files using `this.apiContext`

- `pages/` — Playwright page-object classes, e.g., `LoginPage.ts` contains locators and methods such as `navigate()` and `validateLoginPage()`.

- `types/shims-cucumber-dotenv.d.ts` — TypeScript shims to help Cucumber + dotenv + ts-node work together.

- `reports/allure-results/` — Allure raw results generated during test runs. Use `allure` commands to generate/open a report.

- `docker/Dockerfile` — Example Dockerfile for containerized execution (adapt for CI)

- `tsconfig.json` — TypeScript configuration for the project.

- `scripts/push-to-github.ps1` — convenience PowerShell script included in the repo (example automation).

---

## 🛠 Troubleshooting & tips
- Error: **Executable doesn't exist** for a browser → run `npx playwright install` to download browsers.
- Error: **Cannot navigate to invalid URL** when using `page.goto('/path')` → ensure `BASE_URL` is set in `.env` and `BrowserContext` is created with `baseURL: env.baseUrl` (already implemented).
- Screenshots on failure are attached automatically via hooks; check `reports/allure-results` for artifacts.
- If you see **timeout** errors during navigation, you can increase Cucumber default timeout in `hooks/hooks.ts` via `setDefaultTimeout(...)`.
- For Windows CI, use the `test:ui:headed` script or set `HEADLESS=false` in `.env` for debugging.

---

## ✅ Final verification
- I executed the full test suite locally and confirmed the tests pass: `npm test` → **all scenarios passed**.
- I installed Playwright browsers and verified UI tests in headed mode via `npm run test:ui:headed`.

---

If you'd like, I can:
- add a short **How to debug UI tests** section with common Playwright trace/screenshot commands, or
- run `npx tsc --noEmit` and fix any TypeScript issues if present.

Would you like me to also add a short badge/status (e.g., `Tests: passing`) to the README and/or commit these README changes? ✨

