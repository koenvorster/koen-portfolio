# Performance Testing

This project now supports K6 as a lightweight performance testing layer next to Lighthouse and Playwright.

---

## What K6 Is Used For Here

Use K6 for repeatable request-level performance checks on:
- homepage response behavior
- contact API behavior under light concurrent load

Use Lighthouse for page-quality metrics such as LCP, CLS, TBT, SEO, and best practices.

The two tools are complementary, not interchangeable.

---

## Current K6 Scenarios

- `perf/k6/homepage.js`: homepage smoke load
- `perf/k6/contact-api.js`: contact API smoke load

---

## How to Run

Requirements:
- local app running on port 3000, or set `BASE_URL`
- K6 installed locally: `k6 version`

Commands:

```bash
npm run perf:k6:homepage
npm run perf:k6:contact
npm run perf:k6
```

Custom base URL:

```bash
BASE_URL=http://127.0.0.1:3000 k6 run perf/k6/homepage.js
```

On Windows PowerShell:

```powershell
$env:BASE_URL = 'http://127.0.0.1:3000'
k6 run perf/k6/homepage.js
```

---

## How to Use Results

Use K6 to answer:
- does the route stay responsive under small concurrent load?
- does the contact endpoint remain stable during repeated valid requests?
- do response times regress after major UI or backend changes?

Do not use K6 alone to claim Gate C is fully green. Keep Lighthouse and accessibility checks in the loop.

---

## Recommended Workflow

1. Start the app locally.
2. Run `npm run perf:k6`.
3. Run Lighthouse separately for full page metrics.
4. Record regressions in the QA report or execution board.