# Start Here

Dit project is **feature complete** en volledig operationeel.

---

## Wat is dit project?

De portfolio-website van Koen Vorsters — gebouwd met Next.js 15, TypeScript, Tailwind CSS en een 10-agent AI fleet.

De site is:
- snel (Web Vitals groen)
- professioneel (design tokens, animaties, responsive)
- toegankelijk (WCAG 2.1 AA, axe-validated)
- volledig getest (184 unit tests + Playwright E2E specs)
- beveiligd met Keycloak SSO

---

## Wat staat er allemaal?

| Sectie | Status |
|--------|--------|
| Homepage (Hero, Skills, Projects, AI, Contact) | ✅ live |
| Blog (MDX, syntax highlighting, tags) | ✅ live |
| AI sectie + 6 How-to guides | ✅ live |
| Admin dashboard (BI, offertes, boekhouding, berichten) | ✅ live |
| Keycloak SSO (custom login UI) | ✅ live |
| Internationalisation NL/EN | ✅ live |
| AI chatbot widget | ✅ live |
| Newsletter (Resend Audiences) | ✅ live |
| Dynamic OG images | ✅ live |
| Sitemap + robots.txt | ✅ live |
| JSON-LD structured data | ✅ live |

---

## Hoe starten?

```bash
npm install
docker compose up -d    # Keycloak starten
npm run dev             # http://localhost:3000
npm run test            # 184 tests draaien
```

Zie `README.md` voor volledige instructies.

---

## Welke bestanden moet je eerst lezen?

Als je wilt bijspringen:
1. `README.md` — volledig projectoverzicht
2. `docs/human/PROJECT-UPDATE.md` — laatste stand van zaken
3. `AI-EXECUTION-BOARD.md` — sprinthistorie en volgende stappen

Als je met AI of analyse werkt:
1. `docs/ai/AI-START-HERE.md`
2. `REPO-CONVENTIONS.md`
3. `DECISIONS.md` (ADR-001 t/m ADR-009)

