# QA Automation

End-to-end and API tests for ForgeShop, run against the full stack.

## Tools

Playwright (or whatever you used), TypeScript.

## Structure

```
qa-automation/
├── tests/
│   ├── e2e/       # Browser flows (login, cart, checkout)
│   └── api/       # Backend endpoint tests
├── pages/         # Page objects
├── fixtures/      # Test data
├── playwright.config.ts
└── .env.example   # BASE_URL, test credentials
```

## Setup

```bash
cd qa-automation
npm install
npx playwright install
cp .env.example .env
```

## Run

```bash
npm test                 # all tests
npm run test:e2e         # browser tests only
npx playwright show-report
```

The stack must be running first (see `devops/README.md`), or set `BASE_URL` to a deployed environment.

## Coverage

List the flows covered, e.g. auth, product browsing, cart, checkout.

## CI

Runs on every PR via `.github/workflows/e2e.yml`. Failures block merge.
