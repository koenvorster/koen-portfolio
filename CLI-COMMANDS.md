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
```

### Lighthouse & Accessibility

```bash
npm run lighthouse       # lhci autorun lokaal
npm run lighthouse:open  # Open laatste Lighthouse rapport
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
```
