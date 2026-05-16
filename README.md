# Koen Vorsters Portfolio

Professionele portfolio-website gebouwd met Next.js 15, TypeScript, Tailwind CSS en een volledig AI-agent fleet. Inclusief blog (MDX), admin dashboard, Keycloak SSO, AI howtos sectie en 184 geautomatiseerde tests.

---

## 🚀 Snel starten

```bash
# Dependencies installeren
npm install

# Development server
npm run dev          # http://localhost:3000

# Keycloak SSO starten (vereist Docker)
docker compose up -d
```

Kopieer `.env.example` naar `.env.local` en vul de waarden in — zie `docs/KEYCLOAK-SETUP.md`.

---

## 🛠️ Tech Stack

| Laag | Technologie |
|------|-------------|
| Framework | Next.js 15 (App Router) |
| Taal | TypeScript (strict) |
| Styling | Tailwind CSS v4 + design tokens |
| Animaties | Framer Motion |
| Auth | Keycloak (self-hosted SSO) + NextAuth.js |
| Blog | MDX + next-mdx-remote + Shiki |
| E-mail | Resend |
| AI chat | Vercel AI SDK + OpenAI |
| Analytics | Vercel Analytics + Web Vitals |
| Tests | Jest + RTL + jest-axe + Playwright |
| Visual | Storybook + Chromatic |
| CI/CD | GitHub Actions (Gate A/B/C) |
| Caching | Upstash Redis (rate limiting) |

---

## 📁 Projectstructuur

```
src/
├── app/                     # Next.js App Router routes
│   ├── [locale]/            # NL/EN locale wrappers
│   ├── admin/dashboard/     # Beveiligd admin dashboard
│   │   ├── bi/              # BI Analytics
│   │   ├── boekhouding/     # Boekhouding module
│   │   ├── content/         # Content beheer
│   │   ├── messages/        # Contact berichten
│   │   └── offertes/        # Offertes module
│   ├── ai/                  # AI sectie
│   │   └── howtos/[slug]/   # How-to guides (Langflow, N8N, enz.)
│   ├── api/                 # API routes
│   │   ├── contact/         # Contact form (Resend)
│   │   ├── chat/            # AI chatbot (Vercel AI SDK)
│   │   └── newsletter/      # Newsletter (Resend Audiences)
│   ├── auth/                # Keycloak auth pages
│   ├── blog/[slug]/         # Blog detail (MDX)
│   └── og/                  # Dynamic OG images
├── components/
│   ├── common/              # Navbar, Footer, ThemeToggle, LocaleProvider
│   ├── sections/            # Hero, AI, Projects, Skills, Contact, Blog
│   └── ui/                  # Button, Input, Card, ProjectCard, BlogCard, ChatWidget
├── content/
│   ├── posts/               # Blog MDX bestanden
│   ├── howtos/              # How-to MDX bestanden (6 tools)
│   ├── blog.ts              # Blog content systeem
│   ├── howtos.ts            # Howtos content systeem
│   ├── projects.ts          # Projecten data
│   ├── skills.ts            # Skills data
│   ├── experience.ts        # Werkervaring data
│   ├── ai.ts                # AI sectie data
│   └── siteCopy.ts          # NL/EN site copy
├── hooks/                   # useTheme, useContactForm, useReducedMotion
├── lib/                     # cn, auth, metadata, locale-routing, rateLimit
├── stories/                 # Storybook stories
├── tests/                   # Gedeelde test helpers
└── types/                   # TypeScript types
```

---

## 🧪 Testing

```bash
npm run test             # Jest unit tests (184 tests, 19 suites)
npm run test:coverage    # Met coverage rapport
npm run test:ci          # CI modus (geen watch)
npm run e2e              # Playwright E2E (vereist dev server)
npm run e2e:ui           # Playwright UI modus
npm run validate         # type-check + lint + tests (alles)
```

### Test coverage
- **Unit/Component**: 184 tests over 19 suites
- **Accessibility**: jest-axe checks in elke component suite
- **E2E**: 5 Playwright spec files (homepage, nav, form, responsive, a11y)

---

## 📝 Scripts

```bash
npm run lint             # ESLint
npm run lint:fix         # ESLint met auto-fix
npm run type-check       # TypeScript typecheck
npm run build            # Production build
npm run analyze          # Bundle size analyse
npm run storybook        # Storybook op :6006
npm run chromatic        # Visual diff naar Chromatic
```

---

## 🔐 Authenticatie

Het admin dashboard is beveiligd met Keycloak SSO (self-hosted). Zie `docs/KEYCLOAK-SETUP.md` voor setup-instructies.

```
/admin/dashboard/...     → Vereist Keycloak sessie
/auth/signin             → Custom login UI
```

---

## 🌐 Internationalisation

De site ondersteunt Nederlands (NL) en Engels (EN) via locale routing.

```
/nl/...   → Nederlandse versie (default)
/en/...   → Engelse versie
```

Site copy zit in `src/content/siteCopy.ts`.

---

## 📖 Documentatie

| Doelgroep | Startpunt |
|-----------|-----------|
| Developer | `docs/human/START-HERE.md` |
| AI agent | `docs/ai/AI-START-HERE.md` |
| Architectuur | `DECISIONS.md` (ADR-001 t/m ADR-009) |
| Taakbeheer | `AI-EXECUTION-BOARD.md` |
| Conventions | `REPO-CONVENTIONS.md` |
| Agent fleet | `.github/agents/` (10 agents) |
| Keycloak setup | `docs/KEYCLOAK-SETUP.md` |

---

## 🤖 Agent Fleet

Dit project wordt beheerd met een 10-agent AI fleet:

| Agent | Bestand | Rol |
|-------|---------|-----|
| Manager / Orchestrator | `manager_orchestrator.agent.md` | Sprint coördinatie |
| AI Architect | `AI_architect.agent.md` | ADR-besluiten, structuur |
| Frontend Specialist | `frontend_specialist.agent.md` | React/Next.js componenten |
| Design & UX | `design_ux_specialist.agent.md` | Design tokens, visuele kwaliteit |
| QA & Performance | `qa_performance.agent.md` | Gate A/B/C validatie |
| Backend & API | `backend_api.agent.md` | API routes, auth, validatie |
| Test Engineer | `test_engineer.agent.md` | TDD, Jest, Playwright |
| Content Editor | `content_editor.agent.md` | MDX blog + howtos |
| DevOps & Release | `devops_release.agent.md` | CI/CD, Vercel, release gates |
| Security Reviewer | `security_reviewer.agent.md` | Auth audits, OWASP |

---

## 🚦 CI/CD Gates

| Gate | Controles |
|------|-----------|
| Gate A | lint + typecheck + build + unit tests |
| Gate B | design review + responsive + interactions |
| Gate C | Lighthouse ≥95 + axe = 0 + bundle <200KB |

```bash
node scripts/release-check.js    # GO/NO_GO release beslissing
node scripts/check-adr-compliance.js
node scripts/check-repo-conventions.js
```

---

## Note

Als een `docs/` samenvatting conflicteert met een root-bestand, volg dan het root-bestand.
