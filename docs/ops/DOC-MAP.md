# Doc Map

This file explains what each important document is for.

---

## Fast Map

### Human-facing short docs
- `docs/human/START-HERE.md`: quickest human overview
- `docs/human/PROJECT-UPDATE.md`: current status in plain language
- `docs/human/PROJECT-STORY.md`: plain-language summary of what happened

### AI-facing short docs
- `docs/ai/AI-START-HERE.md`: shortest onboarding route for new AI
- `docs/ai/PROJECT-KNOWLEDGE.md`: reusable project patterns and assumptions
- `docs/ai/RSC-TESTING-GUIDE.md`: focused testing guidance for RSC-heavy surfaces

### Core operational docs
- `AI-EXECUTION-BOARD.md`: live status and blockers
- `PROMPT-LIBRARY.md`: reusable prompts
- `AGENT-OUTPUT-CONTRACT.md`: response structure
- `REPO-CONVENTIONS.md`: implementation rules
- `RELEASE-CHECKLIST.md`: release and rollback
- `DECISIONS.md`: durable decisions

### Validation and delivery support docs
- `QA-CHECKLIST-TEMPLATE.md`: reusable QA gate checklist
- `docs/ops/QA-BASELINE-BRIEF.md`: first full QA baseline brief for the implemented app
- `docs/ops/PERFORMANCE-TESTING.md`: K6 and Lighthouse performance workflow
- `TEST-MATRIX.md`: current testing coverage intent
- `AGENT-VALIDATION-MATRIX.md`: agent-to-validation responsibilities
- `HEADER-HERO-RULES.md`: specific visual guidance for header and hero
- `CLI-COMMANDS.md`: useful command references

### Strategy and setup docs
- `SETUP-SUMMARY.md`: high-level setup plan and roadmap
- `AI-ORCHESTRATION.md`: multi-agent execution model
- `AI-AGENT-QUICK-REFERENCE.md`: quick-start operational usage

### Root project docs
- `README.md`: current project entry file in root
- `AGENTS.md`: repository agent rules bridge
- `CLAUDE.md`: agent reference bridge

### Skill docs
- `FRONTEND-SKILLS.md`
- `DESIGN-SKILLS.md`
- `QA-SKILLS.md`
- `BACKEND-SKILLS.md`

### Agent definitions
- `.github/agents/manager_orchestrator.agent.md`
- `.github/agents/AI_architect.agent.md`
- `.github/agents/frontend_specialist.agent.md`
- `.github/agents/design_ux_specialist.agent.md`
- `.github/agents/qa_performance.agent.md`
- `.github/agents/backend_api.agent.md`

### Codebase areas
- `src/app/`: routes, layout, API routes
- `src/components/`: common, sections, ui, blog, icons
- `src/content/`: typed content model
- `src/lib/`: utilities and integrations
- `src/tests/`: test helpers
- `e2e/`: Playwright tests

---

## Recommended Reading by Role

### Human manager
1. `docs/human/START-HERE.md`
2. `docs/human/PROJECT-UPDATE.md`
3. `AI-EXECUTION-BOARD.md`
4. `docs/ops/WORKFLOW.md`

### New AI agent
1. `docs/ai/AI-START-HERE.md`
2. `REPO-CONVENTIONS.md`
3. `AGENT-OUTPUT-CONTRACT.md`

### Reviewer or analyst
1. `docs/human/PROJECT-STORY.md`
2. `docs/human/PROJECT-UPDATE.md`
3. `DECISIONS.md`
4. `AI-EXECUTION-BOARD.md`
