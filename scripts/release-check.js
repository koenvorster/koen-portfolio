#!/usr/bin/env node
/**
 * release-check.js
 * GO / NO_GO release readiness check — automates RELEASE-CHECKLIST.md.
 *
 * Usage:
 *   node scripts/release-check.js
 *   node scripts/release-check.js --skip-e2e   (skip E2E for quick check)
 *
 * Exit codes:
 *   0 = GO
 *   1 = NO_GO
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve('.');
const SKIP_E2E = process.argv.includes('--skip-e2e');
const SKIP_LIGHTHOUSE = process.argv.includes('--skip-lighthouse');

const results = [];
let blocking = 0;

function run(label, cmd, blocking = true) {
  process.stdout.write(`  ⏳ ${label}...`);
  try {
    execSync(cmd, { stdio: 'pipe', cwd: ROOT });
    console.log(` ✅ PASS`);
    results.push({ label, status: 'PASS' });
    return true;
  } catch (e) {
    console.log(` ❌ FAIL`);
    if (blocking) {
      const output = e.stdout?.toString() || e.stderr?.toString() || '';
      const lines = output.split('\n').slice(0, 10).join('\n');
      if (lines.trim()) console.log(`     ${lines.trim().replace(/\n/g, '\n     ')}`);
    }
    results.push({ label, status: 'FAIL', blocking });
    return false;
  }
}

function fileExists(p) {
  try { return fs.statSync(p).isFile(); } catch { return false; }
}

function check(label, condition, detail = '') {
  if (condition) {
    console.log(`  ✅ ${label}`);
    results.push({ label, status: 'PASS' });
  } else {
    console.log(`  ❌ ${label}${detail ? ` — ${detail}` : ''}`);
    results.push({ label, status: 'FAIL', blocking: true });
    blocking++;
  }
}

// ── Pre-flight ────────────────────────────────────────────────────────────────
console.log('\n🚀 Release Readiness Check — Koen Vorsters Portfolio');
console.log('─'.repeat(60));

// ── Gate A: Build Integrity ───────────────────────────────────────────────────
console.log('\n📋 Gate A: Build Integrity');

const lintOk = run('ESLint', 'npm run lint');
if (!lintOk) blocking++;

const typeOk = run('TypeScript', 'npm run type-check');
if (!typeOk) blocking++;

const testOk = run('Unit Tests', 'npm run test:ci');
if (!testOk) blocking++;

const buildOk = run('Next.js Build', 'npm run build');
if (!buildOk) blocking++;

// ── Gate B: Experience Integrity ─────────────────────────────────────────────
console.log('\n📋 Gate B: Experience Integrity');

if (SKIP_E2E) {
  console.log('  ⏭️  E2E skipped (--skip-e2e flag)');
  results.push({ label: 'E2E Tests', status: 'SKIPPED' });
} else {
  const e2eOk = run('E2E Tests (Playwright)', 'npm run e2e');
  if (!e2eOk) blocking++;
}

// ── Gate C: Trust Integrity ───────────────────────────────────────────────────
console.log('\n📋 Gate C: Trust Integrity');

if (SKIP_LIGHTHOUSE) {
  console.log('  ⏭️  Lighthouse skipped (--skip-lighthouse flag)');
  results.push({ label: 'Lighthouse CI', status: 'SKIPPED' });
} else {
  const lhciOk = run('Lighthouse CI', 'npm run lighthouse');
  if (!lhciOk) blocking++;
}

const a11yOk = run('Accessibility Audit', 'npm run e2e -- --grep "@a11y"', false);
// accessibility is blocking for Gate C
if (!a11yOk) blocking++;

// ── Config Checks ─────────────────────────────────────────────────────────────
console.log('\n📋 Configuration & Documentation');

check('.lighthouserc.json exists', fileExists(path.join(ROOT, '.lighthouserc.json')));
check('RELEASE-CHECKLIST.md exists', fileExists(path.join(ROOT, 'RELEASE-CHECKLIST.md')));
check('DECISIONS.md exists', fileExists(path.join(ROOT, 'DECISIONS.md')));
check('.github/workflows/ci.yml exists', fileExists(path.join(ROOT, '.github', 'workflows', 'ci.yml')));

// ── ADR & Convention Compliance ───────────────────────────────────────────────
console.log('\n📋 ADR & Convention Compliance');

const adrOk = run('ADR Compliance', 'node scripts/check-adr-compliance.js', false);
if (!adrOk) blocking++;

const convOk = run('Repo Conventions', 'node scripts/check-repo-conventions.js', false);
if (!convOk) blocking++;

// ── Summary ───────────────────────────────────────────────────────────────────
console.log('\n' + '═'.repeat(60));

const passed = results.filter(r => r.status === 'PASS').length;
const failed = results.filter(r => r.status === 'FAIL').length;
const skipped = results.filter(r => r.status === 'SKIPPED').length;

console.log(`\n  Results: ${passed} PASS / ${failed} FAIL / ${skipped} SKIPPED`);
console.log(`  Blocking issues: ${blocking}`);

const decision = blocking === 0 ? 'GO' : 'NO_GO';
const emoji = blocking === 0 ? '✅' : '❌';

console.log(`\n${emoji} Release Decision: ${decision}`);

// Write GO/NO_GO report
const report = `Release Decision: ${decision}
Build Health:    ${[lintOk, typeOk, testOk, buildOk].every(Boolean) ? 'PASS' : 'FAIL'}
Gate Status:     A=${[lintOk, typeOk, testOk, buildOk].every(Boolean) ? 'PASS' : 'FAIL'} B=${SKIP_E2E ? 'SKIPPED' : 'see above'} C=${SKIP_LIGHTHOUSE ? 'SKIPPED' : 'see above'}
Open Defects:    ${blocking}
Known Risks:     see RELEASE-CHECKLIST.md
Rollback Ready:  see RELEASE-CHECKLIST.md rollback steps
Owner Sign-Off:  required
Generated:       ${new Date().toISOString()}
`;

const reportPath = path.join(ROOT, '.release-report.txt');
fs.writeFileSync(reportPath, report);
console.log(`\n  Report written to: .release-report.txt\n`);

process.exit(blocking === 0 ? 0 : 1);
