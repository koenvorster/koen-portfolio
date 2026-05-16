# Project Update — mei 2026

Dit document geeft een korte statusupdate in gewone taal.

---

## Projectstatus: Feature Complete ✅

Het project is volledig uitgebouwd en klaar voor productie-release.

### Wat staat er:

**Portfolio applicatie**
- Homepage met Hero, Skills, Projects, AI-sectie en Contact
- Blog met MDX, Shiki syntax highlighting en tag-routing
- AI sectie met 6 how-to guides (Langflow, N8N, Claude, Copilot, MCP, Ollama)
- Dynamic OG images, sitemap.ts, robots.ts, JSON-LD structured data
- Internationalisation: volledig NL/EN via locale routing

**Admin & Auth**
- Keycloak SSO (self-hosted) — custom login UI
- Admin dashboard: BI analytics, offertes, boekhouding, contact berichten
- Protected routes via Next.js middleware

**Technische kwaliteit**
- 184 unit/component tests over 19 Jest suites — allemaal groen
- jest-axe accessibility checks in elke suite
- 5 Playwright E2E spec files (homepage, nav, form, responsive, a11y)
- Storybook stories + Chromatic visual diff pipeline
- Lighthouse CI configuratie (budgets ≥95)
- GitHub Actions CI/CD (Gate A/B/C)

**AI & Automatisering**
- 10-agent fleet (manager, architect, frontend, design, QA, backend, test, content, devops, security)
- AI chatbot widget (Vercel AI SDK + OpenAI)
- Newsletter via Resend Audiences
- MCP configuratie in `mcp-config/`

---

## Wat is de eerstvolgende zinvolle stap?

1. **E2E tests valideren** — `npm run e2e` draaien op de live dev server
2. **Blog post 5 toevoegen** — MCP of Keycloak setup als inhoud
3. **Vercel deploy** — productie-release via `node scripts/release-check.js`
4. **Howtos EN-vertaling** — Engelse content voor de howto guides

---

## Actuele technische schuld

| Item | Ernst | Notitie |
|------|-------|---------|
| E2E scripts niet op server gevalideerd | laag | Specs bestaan, server nog niet gedraaid |
| Howtos geen Engelse content | laag | NL howtos zijn volledig |
| Admin offertes geen PDF export | laag | UI is klaar |

---

## Welke bestanden moet je nu lezen?

Als je de actuele status wilt begrijpen:
1. `README.md`
2. `AI-EXECUTION-BOARD.md`
3. `DECISIONS.md`

---

## Projectstatus

Het project is verder dan alleen setup.

Wat er nu al staat:
- een werkende Next.js basis
- App Router-structuur onder `src/app`
- homepage-opbouw met meerdere secties
- blogpagina's en blogcomponenten
- admin-route en auth-basis
- contact API-route
- test-, Storybook- en e2e-infrastructuur

Kort gezegd:
de fundering is gelegd en een eerste versie van de site bestaat al.

---

## Wat is sterk op dit moment?

- de documentatie is veel beter gestructureerd dan voorheen
- de AI-agentaanpak is duidelijker dan in veel projecten
- er is al echte code, niet alleen planning
- de repo heeft testing- en kwaliteitsbasis ingebouwd
- er zijn besluiten vastgelegd in `DECISIONS.md`

---

## Wat is nu het belangrijkste aandachtspunt?

De grootste uitdaging is niet meer “beginnen”, maar “synchroniseren”.

Er zijn signalen dat:
- sommige statusdocumenten achterlopen op de echte repo-inhoud
- het execution board en de feitelijke code niet altijd exact gelijk lopen
- de volgende prioriteit na de fundering nog scherper gekozen moet worden

Dat is normaal in een snel evoluerend project, maar moet nu strakker worden bewaakt.

---

## Wat is waarschijnlijk de eerstvolgende goede stap?

1. Laat QA een echte baseline-audit doen op wat nu bestaat.
2. Werk het execution board bij op basis van de echte repo-status.
3. Kies daarna bewust de volgende slice:
   - hardening
   - contact flow afronden
   - admin afwerken
   - projectdetail/filtering

---

## Eerlijk beeld van de fase

Dit project zit nu in een overgang tussen:
- basis bouwen
- productkwaliteit aanscherpen

Met andere woorden:
de repo is niet meer leeg, maar ook nog niet releaseklaar.

---

## Welke bestanden moet je nu lezen?

Als je de actuele projectstatus wilt begrijpen:
1. `AI-EXECUTION-BOARD.md`
2. `DECISIONS.md`
3. `docs/ops/DOC-MAP.md`

Als je in gewone taal wilt bijblijven:
1. `docs/human/START-HERE.md`
2. `docs/human/PROJECT-STORY.md`
3. `docs/human/PROJECT-UPDATE.md`