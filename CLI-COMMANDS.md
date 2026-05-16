# CLI Commands — Koen Vorsters Portfolio

Referentiegids voor alle `npm`, `gh` en `npx` commando's in dit project.

---

## npm Scripts (package.json)

> Voeg deze toe aan `package.json` → `scripts` na `npx create-next-app`.

### Development

```bash
npm run dev              # Start dev server op http://localhost:3000
npm run build            # Production build
npm run start            # Start production server lokaal
npm run analyze          # Bundle size analyse (ANALYZE=true next build)
```

### Code Kwaliteit

```bash
npm run lint             # ESLint check
npm run lint:fix         # ESLint met auto-fix
npm run format           # Prettier write
npm run format:check     # Prettier check (CI)
npm run type-check       # tsc --noEmit (geen output files)
npm run validate         # lint + type-check + build in één (Gate A)
```

### Testen

```bash
npm run test             # Jest interactief
npm run test:watch       # Jest watch mode
npm run test:coverage    # Jest met coverage rapport
npm run test:ci          # Jest --ci --coverage --bail (voor CI)
npm run e2e              # Playwright headless
npm run e2e:ui           # Playwright UI mode (visueel debuggen)
npm run e2e:report       # Open laatste Playwright HTML rapport
npm run e2e:codegen      # Playwright codegen (test recorder)
npm run perf:k6:homepage # K6 load smoke voor homepage
npm run perf:k6:contact  # K6 load smoke voor contact API
npm run perf:k6          # Beide K6 smoke tests samen
```

### Lighthouse & Accessibility

```bash
npm run lighthouse       # lhci autorun lokaal
npm run lighthouse:open  # Open laatste Lighthouse rapport
```

### K6

```bash
# Vereist lokaal geïnstalleerde k6 binary
k6 version
k6 run perf/k6/homepage.js
k6 run perf/k6/contact-api.js
```

### Storybook

```bash
npm run storybook        # Start Storybook op poort 6006
npm run storybook:build  # Storybook static build
npm run chromatic        # Visual regression naar Chromatic
```

### Release Helpers

```bash
npm run qa:full          # Volledige QA: lint + type-check + test:ci + e2e + lighthouse
npm run release:check    # GO/NO_GO controle voor productie
```

---

## gh CLI Workflows

### Pull Requests

```bash
# PR aanmaken (opens browser of gebruikt template)
gh pr create --title "feat: [component naam]" --body-file .github/PULL_REQUEST_TEMPLATE.md

# PR met label direct
gh pr create --label "feature" --assignee "@me"

# PR status bekijken
gh pr status

# PR reviewers toevoegen
gh pr edit <PR-nummer> --add-reviewer <username>

# PR mergen (squash — default voor dit project)
gh pr merge <PR-nummer> --squash --delete-branch
```

### CI/CD Status

```bash
# Status van alle recente workflow runs
gh run list --limit 10

# Status van runs op huidige branch
gh run list --branch $(git branch --show-current)

# Bekijk details van een run
gh run view <run-id>

# Bekijk live logs van een run
gh run watch <run-id>

# Download artifacts van een run
gh run download <run-id> --name coverage-report
gh run download <run-id> --name playwright-report
gh run download <run-id> --name lighthouse-results
```

### Workflows Triggeren

```bash
# Handmatig copilot-setup-steps triggeren
gh workflow run copilot-setup-steps.yml

# Handmatig CI triggeren op een branch
gh workflow run ci.yml --ref <branch-naam>

# Alle workflows bekijken
gh workflow list
```

### Issues

```bash
# Issue aanmaken voor een bug
gh issue create --title "bug: [beschrijving]" --label "bug" --body "[reproductiestappen]"

# Issue aanmaken voor een feature
gh issue create --title "feat: [beschrijving]" --label "enhancement"

# Open issues bekijken
gh issue list --state open

# Issue toewijzen
gh issue edit <issue-nummer> --assignee "@me"
```

### Copilot Agent

```bash
# Copilot Coding Agent starten op een issue
gh copilot suggest "Implementeer de Hero-sectie conform FRONTEND-SKILLS.md"

# Copilot uitleg vragen
gh copilot explain "wat doet deze Playwright selector"
```

---

## npx Hulpcommando's

```bash
# Next.js types regenereren
npx next typegen

# TypeScript versie checken
npx tsc --version

# ESLint config debuggen
npx eslint --print-config src/app/page.tsx

# Playwright browsers updaten
npx playwright install --with-deps

# Lighthouse single URL
npx lhci collect --url=http://localhost:3000

# Bundle analyse (zonder npm script)
ANALYZE=true npx next build
```

---

## Gate Commando's (Quick Reference)

```bash
# Gate A — volledig
npm run lint && npm run type-check && npm run test:ci && npm run build

# Gate B — E2E
npm run e2e

# Gate C — Accessibility + Performance
npm run e2e -- --grep "@accessibility"
npm run lighthouse
npm run perf:k6
```

---

## Agent Fleet Commando's (Feature Workflow)

> Gebruik deze commando's als startpunt voor het activeren van de juiste agent uit de fleet.
> Volledig pipeline overzicht: `FEATURE-WORKFLOW.md`

### Nieuwe Feature Starten

**Stap 1 — Manager brief opstellen:**
```bash
# Open AI-EXECUTION-BOARD.md en voeg feature toe
# Activeer vervolgens de agents in volgorde:

# 1. Manager → feature brief schrijven (PROMPT-LIBRARY.md Prompt 10)
# @manager_orchestrator — start feature pipeline voor [FEATURE NAAM]

# 2. AI Architect → ADR check + structuurplan
# @AI_architect — valideer architectuur voor [FEATURE NAAM] conform DECISIONS.md

# 3a. Backend Agent → API route (indien van toepassing)
# @backend_api — implementeer API route voor [FEATURE NAAM]

# 3b. Test Engineer → TDD failing tests schrijven (parallel)
# @test_engineer — schrijf TDD red-phase tests voor [FEATURE NAAM]

# 4. Frontend Specialist → UI component
# @frontend_specialist — bouw UI voor [FEATURE NAAM] conform architectuurplan

# 5. Design Agent → Gate B review
# @design_ux_specialist — review [FEATURE NAAM] voor Gate B

# 6. QA Agent → Gate A/B/C validatie
# @qa_performance — run Gate A/B/C voor [FEATURE NAAM]

# 7. Security Reviewer → security audit (indien auth of API)
# @security_reviewer — voer security review uit voor [FEATURE NAAM]

# 8. DevOps Agent → release
# @devops_release — voer release procedure uit voor [FEATURE NAAM]
```

**CI-checks bij feature branch push:**
```bash
gh run list --branch feature/[naam] --limit 5   # CI status bekijken
gh run watch $(gh run list --branch feature/[naam] --limit 1 --json databaseId -q '.[0].databaseId')
```

---

### Admin Dashboard Update

**Nieuwe admin pagina aanmaken:**
```bash
# Activeer de juiste agents (PROMPT-LIBRARY.md Prompt 11):

# 1. Frontend Specialist → pagina bouwen
# @frontend_specialist — bouw admin pagina: src/app/admin/dashboard/[pad]/page.tsx

# 2. Backend Agent → API route (indien data nodig)
# @backend_api — maak admin API route: src/app/api/admin/[feature]/route.ts

# 3. Security Reviewer → auth coverage check
# @security_reviewer — verifieer dat nieuwe admin routes beschermd zijn via middleware

# Design token verificatie (uitvoeren na bouwen):
grep -rn "text-text-main\|text-text-muted\|bg-secondary[^-]\|bg-accent[^-]\|text-accent[^-]" src/app/admin/
# Verwacht: 0 resultaten (alle admin pagina's moeten semantische tokens gebruiken)

# Correcte tokens checken:
grep -rn "text-text-primary-light\|text-text-secondary-light\|bg-secondary-light" src/app/admin/
```

**Admin route protection check:**
```bash
# Verifieer dat middleware alle admin routes beschermt
cat middleware.ts | grep -A 10 "admin"

# Test admin redirect (zonder sessie → moet redirecten naar login)
npm run dev &
curl -I http://localhost:3000/admin/dashboard
# Verwacht: 307 redirect naar /api/auth/signin
```

---

### Release Gates Check

**Volledig release validatie process:**
```bash
# Stap 1: Gate A — Code kwaliteit
npm run validate              # lint + typecheck + build in één
npm run test:ci               # unit tests met coverage
node scripts/check-adr-compliance.js  # 0 violations vereist

# Stap 2: Gate B/C — E2E + Performance
npm run e2e                   # Playwright flows (headless)
npm run e2e -- --grep "@accessibility"  # axe: 0 violations
npm run lighthouse            # alle categorieën ≥ 95

# Stap 3: Security check
npm audit --audit-level=high  # geen high/critical vulnerabilities
grep -rn "secret\|password" src/ --include="*.ts" | grep -v "process.env\|test\|mock"

# Stap 4: Release go/no-go beslissing
node scripts/release-check.js  # GO of NO_GO

# Stap 5: Full QA suite (alles in één)
npm run qa:full               # lint + typecheck + test:ci + e2e + lighthouse
```

**DevOps Agent activeren voor release:**
```bash
# @devops_release — voer release procedure uit
# Voert stappen 1-5 uit en geeft GO/NO_GO oordeel
# Bij GO: version bump + Vercel deployment

# Version bump + tag
npm version patch             # of: minor | major
git push origin main --tags

# Vercel productie deploy
vercel --prod

# Post-deploy smoke test
curl -I https://koenvorsters.be  # verwacht: 200
npm run lighthouse             # productie lighthouse check
```

**Rollback (bij deployment issue):**
```bash
# Vercel rollback naar vorige deploy
vercel rollback

# Git revert (indien code issue)
git revert HEAD --no-edit
git push origin main
```
