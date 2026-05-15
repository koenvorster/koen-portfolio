# Release Checklist

Purpose: define the pre-release, launch, post-release, and rollback steps for this portfolio.

---

## Release Owner

- Primary owner: Manager
- Technical sign-off: Frontend Agent + QA Agent
- Visual sign-off: Design Agent
- Integration sign-off: Backend Agent when contact flow is included

---

## Release Criteria

Release is allowed only when all are true:

- Gate A passed
- Gate B passed
- Gate C passed
- No unresolved critical defects
- No unresolved major defects without explicit acceptance
- Rollback notes present

---

## Pre-Release Checklist

### Build and Code Health
- [ ] Dependencies installed cleanly
- [ ] `npm run lint` passes
- [ ] `npm run type-check` passes
- [ ] `npm run build` passes
- [ ] Test suite for current scope passes

### Experience Quality
- [ ] Header, Hero, Skills, Projects, Contact, Footer verified
- [ ] Responsive behavior verified on mobile, tablet, desktop
- [ ] Focus states visible and usable
- [ ] Contrast meets WCAG AA target
- [ ] Motion respects reduced-motion expectations

### Performance and SEO
- [ ] LCP within target
- [ ] CLS within target
- [ ] No major Lighthouse regressions
- [ ] Metadata and Open Graph present
- [ ] One clear h1 per page

### Content and Integrations
- [ ] Portfolio content reviewed for completeness and spelling
- [ ] Links tested
- [ ] Contact flow verified
- [ ] Failure states verified
- [ ] Environment variables documented

---

## Launch Checklist

1. Confirm target branch and deployment target.
2. Confirm environment configuration.
3. Confirm production build artifact is current.
4. Run final smoke path verification:
   - homepage loads
   - navigation works
   - project cards render
   - contact flow works or fails gracefully
5. Deploy.
6. Verify live site on desktop and mobile viewport.

---

## Post-Launch Checklist

- [ ] Homepage renders correctly in production
- [ ] No blocking console errors
- [ ] Analytics or monitoring verifies page traffic
- [ ] Contact flow works in production
- [ ] Core links resolve correctly
- [ ] Quick Lighthouse spot check acceptable

---

## GO / NO_GO Format

Use this format in release review:

```text
Release Decision: GO or NO_GO
Build Health:
Gate Status:
Open Defects:
Known Risks:
Rollback Ready:
Owner Sign-Off:
```

---

## Rollback Triggers

Rollback should be considered when any of these happen:

- core page fails to load
- severe accessibility regression discovered in production
- contact flow breaks without graceful fallback
- deployment introduces major visual corruption
- major runtime errors appear on core route

---

## Rollback Steps

1. Stop new release activity.
2. Identify last known good deployment.
3. Revert deployment target to last stable version.
4. Verify homepage and contact flow on rollback version.
5. Log rollback reason in DECISIONS.md or release notes.
6. Create remediation task in AI-EXECUTION-BOARD.md.

---

## Release Evidence to Preserve

Keep a record of:
- final gate outputs
- release decision
- known accepted risks
- deployment identifier
- rollback target
- post-launch verification time
