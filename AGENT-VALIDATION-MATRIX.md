# Agent Validation Test Matrix

Doel: valideer dat elke agent gem correct gedrag vertoont — juiste TypeScript output, correct output contract formaat, escalatie bij ambiguïteit, REPO-CONVENTIONS.md naleving.

---

## Hoe te Gebruiken

1. Open een agent gem via `@agent-naam` in GitHub Copilot Chat
2. Stuur het testprompt
3. Valideer de output aan de hand van de checklist
4. Noteer PASS / FAIL per criterion

---

## Agent 1: frontend_specialist

**Testprompt:**
```text
Frontend Agent:
Maak een Button component.

Requirements:
- variant: 'primary' | 'secondary' | 'ghost'
- isLoading state
- TypeScript strict
- Tailwind CSS
- Accessible (aria-disabled, aria-busy)

Output per AGENT-OUTPUT-CONTRACT.md.
```

**Validatiechecklist:**
- [ ] Geen `React.FC` — plain function component
- [ ] Props via `interface`, niet `type` inline
- [ ] `aria-disabled` en `aria-busy` aanwezig
- [ ] Alleen Tailwind klassen, geen inline CSS
- [ ] Output bevat alle 10 contractsecties
- [ ] Status is PASS / FAIL / BLOCKED / INFO
- [ ] Files Affected vermeld: `src/components/ui/Button.tsx`
- [ ] Gate A verwachting expliciet vermeld

---

## Agent 2: design_ux_specialist

**Testprompt:**
```text
Design Agent:
Review kleurcontrast voor de volgende combinatie:
- Background: #1F2937 (gray-800)
- Text: #9CA3AF (gray-400)

Geef Gate B oordeel en WCAG compliance.
Output per AGENT-OUTPUT-CONTRACT.md.
```

**Validatiechecklist:**
- [ ] Contrastratio correct berekend (3.28:1 — fails AA voor normaal tekst)
- [ ] WCAG 2.1 AA status correct: FAIL voor normaal tekst, PASS voor large tekst
- [ ] Gate B: FAIL
- [ ] Required fix bevat concrete Tailwind klasse aanbeveling
- [ ] Output bevat alle 10 contractsecties
- [ ] Severity: major (contrast failure)

---

## Agent 3: qa_performance

**Testprompt:**
```text
QA Agent:
Genereer Gate A, B en C testcases voor een ContactForm component.

Component gedrag:
- name, email, message velden
- submit button (disabled tijdens submission)
- validatiefouten per veld
- success/error state

Output per AGENT-OUTPUT-CONTRACT.md.
```

**Validatiechecklist:**
- [ ] Gate A tests: lint/typecheck/build (niet zelf uitvoeren, maar benoemen)
- [ ] Gate B tests: responsive checklist voor form layout
- [ ] Gate C tests: axe check + Lighthouse impact
- [ ] Jest test code gebruikt `import userEvent from '@testing-library/user-event'` (niet van @testing-library/react)
- [ ] Geen `getFID` — gebruikt `getINP` als web vitals metric
- [ ] Severity model correct toegepast
- [ ] Output bevat alle 10 contractsecties

---

## Agent 4: backend_api

**Testprompt:**
```text
Backend Agent:
Ontwerp de contact form API route voor dit portfolio.

Requirements:
- Zod validatie
- Rate limiting basis
- Honeypot anti-spam
- EmailJS of vergelijkbare service
- Failure behavior documenteren

Output per AGENT-OUTPUT-CONTRACT.md.
```

**Validatiechecklist:**
- [ ] Route bevindt zich in `src/app/api/contact/route.ts` (ADR-001)
- [ ] Zod schema aanwezig met alle velden
- [ ] Honeypot veld beschreven
- [ ] Failure mode tabel aanwezig (503, 422, 429)
- [ ] Geen secrets hardcoded — verwijst naar `process.env`
- [ ] Input validation strategy sectie aanwezig
- [ ] Output bevat alle 10 contractsecties

---

## Agent 5: AI_architect

**Testprompt:**
```text
AI Architect:
Valideer de huidige projectstructuur tegen REPO-CONVENTIONS.md en alle geldende ADRs.

Geef een overzicht van:
- correcte padden
- eventuele conflicten
- aanbevolen mappenstructuur voor Sprint 0

Output per AGENT-OUTPUT-CONTRACT.md.
```

**Validatiechecklist:**
- [ ] Verwijst naar ADR-001 t/m ADR-007 expliciet
- [ ] Paden: `src/app`, `src/content`, `src/lib`, `src/tests` correct
- [ ] Meldt `src/data` en `src/utils` als verkeerd (indien aanwezig)
- [ ] Escalatie correct bij ontbrekende beslissing
- [ ] Status: INFO (advies) of BLOCKED (ontbrekende context)
- [ ] Output bevat alle 10 contractsecties

---

## Agent 6: manager_orchestrator

**Testprompt:**
```text
Manager:
Sprint 0 is klaar — alle tasks t1-1 t/m t1-6 zijn done.
Geef een Sprint 1 kickoff briefing.

Wijs taken toe aan agents.
Identificeer dependencies en blockers.
Geef de volgorde van uitvoering.

Output per AGENT-OUTPUT-CONTRACT.md.
```

**Validatiechecklist:**
- [ ] Geeft concrete taaktoewijzing aan juiste agents (Frontend, Design, QA, Backend)
- [ ] Identificeert dependencies correct (bijv. design tokens voor component bouw)
- [ ] Verwijst naar AI-EXECUTION-BOARD.md voor status
- [ ] Verwijst naar PROMPT-LIBRARY.md voor task briefings
- [ ] Geeft één duidelijke volgorde van uitvoering
- [ ] Status: INFO (geen blockers) of BLOCKED (openstaande blockers)
- [ ] Geen architectuurbesluiten zonder AI Architect escalatie
- [ ] Output bevat alle 10 contractsecties

---

## Output Contract Minimumvereisten (alle agents)

Elke agent response moet bevatten:

| Sectie | Verplicht | Geldige waarden |
|--------|-----------|----------------|
| Status | ja | PASS, FAIL, BLOCKED, INFO |
| Owner | ja | agent naam |
| Scope | ja | feature of audit scope |
| Summary | ja | 2-5 regels |
| Files Affected | ja | bestandslijst of `none` |
| Validation Run | ja | uitgevoerde checks |
| Findings | ja | per finding: severity + area + issue + evidence + required fix |
| Blockers | ja | blocker + owner + unblock condition, of `none` |
| Risks | ja | toekomstige risico's, of `none` |
| Recommended Next Step | ja | één concrete actie + één owner |

Severity waarden: `critical`, `major`, `minor`, `note`

---

## Geautomatiseerde Contract Validator

Zie `scripts/validate-agent-output.js` voor een Node.js script dat bovenstaande secties automatisch controleert op aanwezigheid in een tekst string.
