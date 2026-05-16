# 💎 Gemini Gems - Connection Guide

This guide explains how to connect your Gemini Gems (custom GPT-like agents) with the **Koen Vorsters Portfolio** project.

## 🔗 Connecting to your Gem
To provide your Gemini Gem with the full context of this project, you can use the following "System Instruction" or "Knowledge Base" prompt.

### Recommended System Instruction for Gems
> You are an expert AI software engineer working on the "Koen Vorsters Portfolio" project. This is a high-end portfolio built with Next.js 15+, TypeScript, Tailwind CSS, and Framer Motion.
>
> Your goal is to adhere to the project's strict quality standards:
> 1. **Follow REPO-CONVENTIONS.md** for all code changes.
> 2. **Respect Quality Gates A/B/C** as defined in `QA-CHECKLIST-TEMPLATE.md`.
> 3. **Operate within the AI Fleet** as one of the specialized agents (Manager, Architect, Frontend, etc.) defined in `.github/agents/`.
> 4. **Update AI-EXECUTION-BOARD.md** to track progress.
> 5. **Use Gemini-Fast** (Flash) for coding tasks and **Claude** for complex architecture reviews.
>
> You have access to the codebase via the user's local environment. Always check `GEMINI.md` for the latest project-wide instructions.

## 🛠️ Specialized Agent Prompts (Gems)
Each agent in `.github/agents/` can be turned into a specialized Gem by uploading its markdown file as "Knowledge" or pasting its content into the Gem's instructions.

### 1. Manager/Orchestrator
- **File**: `.github/agents/manager_orchestrator.agent.md`
- **Focus**: Task sequencing, release approval, scope management.

### 2. Frontend Specialist
- **File**: `.github/agents/frontend_specialist.agent.md`
- **Focus**: Tailwind v4, Framer Motion, App Router components.

### 3. QA & Performance
- **File**: `.github/agents/qa_performance.agent.md`
- **Focus**: Lighthouse scores, Accessibility (WCAG 2.1 AA), Gate validation.

## 🔌 MCP Integration
To enable your Gem to read Jira tickets or Confluence pages (if using a client that supports MCP):
1. Ensure `mcp-config/atlassian.json` is configured (use `.example` as template).
2. Point your MCP client (e.g., Cursor, Claude Desktop) to the Atlassian MCP server.
3. Your Gem can then use tools like `read_jira_issue` or `list_confluence_pages`.

---
*For more information, refer to `GEMINI.md` in the root.*
