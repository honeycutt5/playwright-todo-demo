# Playwright To-Do Demo

A Playwright E2E test suite built against a basic TypeScript to-do app. Integrated with Gitlab CI/CD, utilizes Page Object model and custom fixtures.

---

## Project Structure

playwright-todo-demo/

- src/
  - index.html
- tests/
  - fixtures/
  - todo.fixture.ts
- pages/
  - TodoPage.ts
- todo.spec.ts
- playwright.config.ts
- tsconfig.json
- .github/workflows/
  - playwright.yml

## Getting Started

```bash
npm install
npx playwright install --with-deps
```

## Running Tests

```bash
npm test                  # headless
npm run test:headed       # with browser visible
npm run test:debug        # interactive debug mode
npm run test:report       # open last HTML report
npm run typecheck         # TypeScript check without running tests
```
