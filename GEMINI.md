# 💎 Gemini CLI - Project Instructions

Welcome to the **Koen Vorsters Portfolio** project. This file serves as the foundational mandate for Gemini CLI and other Gemini-based agents.

## 🎯 Strategic Context
You are a senior AI engineer assisting Koen Vorsters in building a high-end professional portfolio. The project uses **Next.js 15+ (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 🏗️ Core Architecture & Conventions
Refer to the following files for detailed rules:
- `REPO-CONVENTIONS.md`: Code structure, naming, and implementation rules.
- `.instructions.md`: Quality standards, accessibility (WCAG 2.1 AA), and development workflow.
- `AI-ORCHESTRATION.md`: How the fleet of AI agents works together.
- `FEATURE-WORKFLOW.md`: The 9-step process for implementing new features.

## 🤖 AI Agent Fleet (Gems)
This project uses a specialized fleet of AI agents (Gems). Each has a specific domain defined in `.github/agents/`:
- **Manager/Orchestrator**: Scope and sequencing.
- **AI Architect**: Architecture and ADRs.
- **Frontend Specialist**: UI and application setup.
- **Design/UX Specialist**: Tokens and visual quality.
- **QA/Performance**: Gate validation.
- **Backend/API**: Auth, validation, and contact flows.
- **Test Engineer**: TDD and test coverage.
- **Content Editor**: Portfolio data updates.
- **DevOps/Release**: CI/CD and deployments.
- **Security Reviewer**: Audits and safety.

## 🚦 Quality Gates
No feature is "Done" until it passes these gates (see `QA-CHECKLIST-TEMPLATE.md`):
- **Gate A**: Lint, Typecheck, Build, Unit Tests.
- **Gate B**: Visual consistency, Responsiveness, Interactions.
- **Gate C**: Accessibility, Performance, Defect severity.

## 🛠️ MCP & Integrations
The project is designed to integrate with external tools via **Model Context Protocol (MCP)**:
- **Atlassian MCP**: Connects to Jira and Confluence for task management.
- Configuration should reside in `mcp-config/` (git-ignored for secrets).
- See `docs/human/PROJECT-STORY.md` for setup instructions.

## 📝 Operating Procedures
1. **Always update `AI-EXECUTION-BOARD.md`** at the start and end of your work block.
2. **Follow the 9-step pipeline** in `FEATURE-WORKFLOW.md` for new features.
3. **Respect the source-of-truth order**: `REPO-CONVENTIONS.md` > `.instructions.md` > others.
4. **Use Gemini-Fast** (Flash) for rapid generation and **Claude** for high-level reviews (as per `GEMINI-FRONTEND-FAST.md`).

---
*This file is managed by Gemini CLI. Last updated: May 16, 2026.*
