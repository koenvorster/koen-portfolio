# Repo Conventions

Purpose: define the working rules for code structure, naming, boundaries, validation, and implementation choices in this repository.

---

## Source of Truth Order

If documents conflict, use this precedence:

1. REPO-CONVENTIONS.md
2. .instructions.md
3. AI-ORCHESTRATION.md
4. skill files
5. quick reference notes

---

## Framework Baseline

- Framework: Next.js 14+
- Router: App Router
- Source root: `src`
- App entry: `src/app`
- Language: TypeScript strict mode
- Styling: Tailwind CSS
- Motion: Framer Motion

Rule: do not introduce the Pages Router unless a decision entry explicitly changes this.

---

## Folder Structure

Target structure:

```text
src/
  app/
  components/
    common/
    sections/
    forms/
    ui/
  content/
  lib/
  hooks/
  types/
  styles/
  tests/
```

Documentation structure:

```text
docs/
  human/
  ai/
  ops/
```

Rules:
- `app/` contains routes, layouts, metadata wiring, and page composition.
- `components/` contains presentational and interactive UI.
- `content/` contains typed portfolio data and configuration.
- `lib/` contains helpers, formatters, and integration utilities.
- `types/` contains shared domain types when not colocated.
- `tests/` contains test helpers and broader integration support.
- `docs/` contains short readable onboarding and summary documents.
- repository root contains detailed source-of-truth operating documents.

---

## Naming Rules

- Components: PascalCase file names
- Hooks: camelCase prefixed with `use`
- Helpers: camelCase
- Types: PascalCase
- Constants: UPPER_SNAKE_CASE only when truly constant; otherwise camelCase exports
- Route segments: lowercase and URL-safe

Examples:
- `Hero.tsx`
- `ProjectCard.tsx`
- `useReducedMotionPreference.ts`
- `portfolioConfig.ts`

---

## Component Rules

- Prefer plain typed function components over `React.FC`.
- Keep components focused on one responsibility.
- Split components before they exceed roughly 200 lines or mix layout, state, and data mapping heavily.
- Keep view logic close to the component; move reusable logic to hooks or `lib/` only when reused or clearly complex.
- Prefer composition over prop explosions.

---

## Server and Client Component Policy

Default rule:
- Start with Server Components.
- Use `use client` only when interactivity, browser APIs, local state, or animation hooks require it.

Do not mark whole page trees as client components just for convenience.

---

## Content Model Rules

- Portfolio content must live in typed source files under `src/content`.
- Do not hardcode project, skill, or profile data inside UI components.
- Each project record should include at minimum:
  - id
  - title
  - summary
  - role
  - stack
  - links
  - media
  - featured flag

If content becomes large, split by domain file rather than one large blob.

---

## Styling Rules

- Use Tailwind utilities first.
- Use semantic tokens, not hardcoded colors, once token baseline exists.
- Keep spacing on a predictable rhythm.
- Avoid inline styles except for truly dynamic runtime values.
- Respect reduced motion preferences.

---

## Motion Rules

- Motion must support meaning, not decoration only.
- Prefer opacity and transform.
- Avoid long chained animations on first load.
- Default interaction duration target: 200ms to 400ms.
- Add reduced-motion fallback for non-essential animation.

---

## Accessibility Rules

- One clear h1 per page.
- Use semantic landmarks.
- All interactive controls must be keyboard reachable.
- Visible focus state is required.
- Color must not be the only signal.
- Forms need labels, errors, and status messaging.

---

## Testing and Validation Rules

Required scripts once the app exists:

- `npm run dev`
- `npm run lint`
- `npm run type-check`
- `npm run build`
- `npm run test`
- `npm run analyze`

Before merge, the relevant scope should pass:
- lint
- type-check
- build
- scope-appropriate QA gate review

---

## Performance Budgets

Use these as planning budgets until real baselines exist:

- LCP: under 2.5s
- CLS: under 0.1
- TBT: under 200ms
- initial JS budget: keep core path lean and avoid unnecessary third-party dependencies
- images: optimize size and dimensions before adding them to pages

If a decision increases bundle or runtime cost, log it in DECISIONS.md.

---

## Dependency Rules

- Prefer mature, minimal dependencies.
- Do not add a dependency when platform APIs or existing libraries already solve it.
- New dependencies must justify size, maintenance cost, and accessibility impact.

---

## Documentation Rules

Update documentation when any of these change:
- repo conventions
- architecture decisions
- release process
- content schema
- scripts or gates

Additional documentation rules:
- keep entry-point documents short and skimmable
- put human-readable summaries in `docs/human`
- put AI onboarding and reusable knowledge in `docs/ai`
- put concise process guidance and doc maps in `docs/ops`
- do not create new large root-level docs unless they are true source-of-truth files

---

## Decision Freeze for Sprint 0

These are fixed unless explicitly changed in DECISIONS.md:

1. App Router under `src/app`
2. Typed content-first portfolio data
3. Gate A/B/C required before merge
4. Tailwind and Framer Motion as core UI stack
