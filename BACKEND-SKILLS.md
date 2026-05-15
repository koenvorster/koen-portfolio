# Backend Skills

Agent role: contact flow integration, validation, anti-abuse safeguards, environment handling, and production-safe backend decisions.

---

## Core Responsibilities

### Contact Flow Design
Use the simplest reliable approach for the first release.

Goals:
- messages can be sent reliably
- invalid submissions are rejected cleanly
- users get clear success and failure feedback
- setup remains easy to maintain

---

## Input Validation Rules

Always validate:
- name
- email
- message length
- required fields
- basic format constraints

Rules:
- never trust client-side validation alone
- keep error messages clear but not overly detailed
- reject malformed or empty payloads early

---

## Anti-Abuse Baseline

The first release should include a minimal abuse protection layer.

Preferred baseline:
1. honeypot field
2. basic rate limiting or provider-level throttling
3. server-side validation
4. graceful fallback message on failure

Do not over-engineer this before real traffic exists.

---

## Failure Behavior

When the contact flow fails:
- do not silently fail
- show a human-readable message
- preserve user input when possible
- log enough context for debugging without exposing sensitive data

---

## Environment Handling

Rules:
- keep secrets out of the repo
- document required variables
- define local and production expectations clearly
- fail early if critical configuration is missing

---

## Integration Principles

- prefer small, proven integrations over custom backend complexity
- avoid introducing infrastructure that is too heavy for a portfolio site
- document provider tradeoffs in `DECISIONS.md`
- verify release readiness through `RELEASE-CHECKLIST.md`

---

## Definition of Good Backend Work

A good backend contribution:
- keeps the contact path simple
- validates inputs safely
- documents configuration clearly
- provides predictable failure behavior
- does not create unnecessary long-term maintenance cost
