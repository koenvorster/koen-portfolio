#!/usr/bin/env node
/**
 * check-adr-compliance.js
 * Validates that the codebase conforms to ADR-001 through ADR-006 (DECISIONS.md).
 *
 * Usage:
 *   node scripts/check-adr-compliance.js
 *   node scripts/check-adr-compliance.js --root ./src
 *
 * Exit codes:
 *   0 = all ADRs satisfied
 *   1 = one or more ADR violations found
 */

const fs = require('fs');
const path = require('path');

const ROOT = process.argv.includes('--root')
  ? path.resolve(process.argv[process.argv.indexOf('--root') + 1])
  : path.resolve('.');

const SRC = path.join(ROOT, 'src');

const violations = [];
const warnings = [];

function pass(adr, check) {
  console.log(`  ✅ ${adr}: ${check}`);
}

function fail(adr, check, detail) {
  console.log(`  ❌ ${adr}: ${check}`);
  if (detail) console.log(`     → ${detail}`);
  violations.push({ adr, check, detail });
}

function warn(adr, check, detail) {
  console.log(`  ⚠️  ${adr}: ${check}`);
  if (detail) console.log(`     → ${detail}`);
  warnings.push({ adr, check, detail });
}

function dirExists(p) {
  try { return fs.statSync(p).isDirectory(); } catch { return false; }
}

function fileExists(p) {
  try { return fs.statSync(p).isFile(); } catch { return false; }
}

function findFilesRecursive(dir, predicate, results = []) {
  if (!dirExists(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      findFilesRecursive(fullPath, predicate, results);
    } else if (entry.isFile() && predicate(entry.name, fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

function grepInFile(filePath, pattern) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return pattern.test(content);
  } catch { return false; }
}

function grepAllFiles(dir, extensions, pattern) {
  const matches = [];
  findFilesRecursive(dir, (name) => extensions.some(ext => name.endsWith(ext))).forEach(f => {
    if (grepInFile(f, pattern)) matches.push(f);
  });
  return matches;
}

// ── ADR-001: App Router under src/app, NO Pages Router ──────────────────────
console.log('\n📋 ADR-001: App Router (no Pages Router)');

if (!dirExists(SRC)) {
  warn('ADR-001', 'src/ directory missing', 'App not yet initialized — run npx create-next-app');
} else {
  if (dirExists(path.join(SRC, 'app'))) {
    pass('ADR-001', 'src/app exists');
  } else {
    fail('ADR-001', 'src/app missing', 'Create src/app with App Router structure');
  }

  if (dirExists(path.join(SRC, 'pages')) || dirExists(path.join(ROOT, 'pages'))) {
    fail('ADR-001', 'pages/ directory found — Pages Router forbidden', 'Remove pages/ and migrate to src/app');
  } else {
    pass('ADR-001', 'No pages/ directory (Pages Router absent)');
  }
}

// ── ADR-002: Typed content in src/content, NOT src/data ─────────────────────
console.log('\n📋 ADR-002: Content in src/content');

if (dirExists(SRC)) {
  if (dirExists(path.join(SRC, 'data'))) {
    fail('ADR-002', 'src/data exists — use src/content instead', 'Move all content files to src/content/');
  } else {
    pass('ADR-002', 'No src/data directory');
  }

  const contentMatches = grepAllFiles(
    path.join(SRC, 'components'),
    ['.tsx', '.ts'],
    /projects\s*=\s*\[|skills\s*=\s*\[|profile\s*=\s*\{/
  );
  if (contentMatches.length > 0) {
    fail('ADR-002', 'Hardcoded content detected in components',
      contentMatches.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('ADR-002', 'No hardcoded portfolio content in components');
  }
}

// ── ADR-003: Gate A/B/C required before merge ────────────────────────────────
console.log('\n📋 ADR-003: Gate A/B/C CI enforcement');

const ciFile = path.join(ROOT, '.github', 'workflows', 'ci.yml');
if (fileExists(ciFile)) {
  const ciContent = fs.readFileSync(ciFile, 'utf8');
  const hasGateA = /lint|typecheck|unit.?test/i.test(ciContent);
  const hasGateB = /e2e|playwright/i.test(ciContent);
  const hasGateC = /lighthouse|axe|bundle/i.test(ciContent);

  hasGateA ? pass('ADR-003', 'Gate A jobs present in ci.yml') : fail('ADR-003', 'Gate A missing from ci.yml');
  hasGateB ? pass('ADR-003', 'Gate B (E2E) present in ci.yml') : fail('ADR-003', 'Gate B missing from ci.yml');
  hasGateC ? pass('ADR-003', 'Gate C (Lighthouse/axe) present in ci.yml') : fail('ADR-003', 'Gate C missing from ci.yml');
} else {
  warn('ADR-003', '.github/workflows/ci.yml missing', 'Create CI workflow to enforce gates');
}

// ── ADR-004: Tailwind CSS + Framer Motion ONLY ───────────────────────────────
console.log('\n📋 ADR-004: Tailwind CSS + Framer Motion only');

if (dirExists(SRC)) {
  const cssModules = findFilesRecursive(SRC, (name) => /\.module\.(css|scss|sass)$/.test(name));
  if (cssModules.length > 0) {
    fail('ADR-004', 'CSS Modules found — use Tailwind utilities',
      cssModules.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('ADR-004', 'No CSS Module files found');
  }

  const scssFiles = findFilesRecursive(SRC, (name) => /\.(scss|sass|less)$/.test(name));
  if (scssFiles.length > 0) {
    fail('ADR-004', 'SCSS/SASS/LESS files found — Tailwind only',
      scssFiles.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('ADR-004', 'No SCSS/SASS/LESS files found');
  }

  const styledMatches = grepAllFiles(SRC, ['.tsx', '.ts'], /from ['"]styled-components['"]|from ['"]@emotion/);
  if (styledMatches.length > 0) {
    fail('ADR-004', 'styled-components or emotion imports found',
      styledMatches.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('ADR-004', 'No styled-components or emotion imports');
  }
}

// ── ADR-007: NextAuth.js — .env.local must not contain secrets in git ─────────
console.log('\n📋 ADR-007: NextAuth.js — secrets not committed');

const envLocal = path.join(ROOT, '.env.local');
const envExample = path.join(ROOT, '.env.example');
const gitignoreFile = path.join(ROOT, '.gitignore');

if (fileExists(gitignoreFile)) {
  const gitignoreContent = fs.readFileSync(gitignoreFile, 'utf8');
  if (/\.env\.local|\.env\*/.test(gitignoreContent)) {
    pass('ADR-007', '.env.local is in .gitignore');
  } else {
    fail('ADR-007', '.env.local is NOT in .gitignore — secrets may be committed',
      'Add .env.local to .gitignore immediately');
  }
} else {
  warn('ADR-007', '.gitignore not found', 'Create .gitignore with .env.local excluded');
}

if (fileExists(envLocal)) {
  warn('ADR-007', '.env.local exists locally (expected, not committed)', 'Verify it is in .gitignore');
}

if (!fileExists(envExample)) {
  warn('ADR-007', '.env.example missing', 'Create .env.example with placeholder keys for NEXTAUTH_SECRET, GITHUB_ID, GITHUB_SECRET');
}

// ── REPO-CONVENTIONS: React.FC forbidden ─────────────────────────────────────
console.log('\n📋 REPO-CONVENTIONS: No React.FC');

if (dirExists(SRC)) {
  const reactFCMatches = grepAllFiles(SRC, ['.tsx', '.ts'], /React\.FC[<\s]/);
  if (reactFCMatches.length > 0) {
    fail('REPO-CONV', 'React.FC usage found — use plain function components',
      reactFCMatches.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('REPO-CONV', 'No React.FC usage');
  }
}

// ── REPO-CONVENTIONS: src/utils forbidden (must be src/lib) ──────────────────
console.log('\n📋 REPO-CONVENTIONS: src/lib (not src/utils)');

if (dirExists(SRC)) {
  if (dirExists(path.join(SRC, 'utils'))) {
    fail('REPO-CONV', 'src/utils found — rename to src/lib per REPO-CONVENTIONS.md', 'git mv src/utils src/lib');
  } else {
    pass('REPO-CONV', 'No src/utils directory');
  }
}

// ── REPO-CONVENTIONS: No inline styles (except dynamic values) ───────────────
console.log('\n📋 REPO-CONVENTIONS: No inline styles');

if (dirExists(SRC)) {
  const inlineStyleMatches = grepAllFiles(
    path.join(SRC, 'components'),
    ['.tsx'],
    /style=\{\{(?!.*framer|.*motion|.*transform|.*opacity)/
  );
  if (inlineStyleMatches.length > 0) {
    warn('REPO-CONV', 'Possible inline styles found (non-motion)',
      inlineStyleMatches.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('REPO-CONV', 'No non-motion inline styles detected');
  }
}

// ── Summary ──────────────────────────────────────────────────────────────────
console.log('\n' + '─'.repeat(60));
console.log(`\nADR Compliance Check — Summary`);
console.log(`  Violations: ${violations.length}`);
console.log(`  Warnings:   ${warnings.length}`);

if (violations.length === 0 && warnings.length === 0) {
  console.log('\n✅ PASS — All ADR checks passed\n');
  process.exit(0);
} else if (violations.length === 0) {
  console.log('\n✅ PASS (with warnings) — No blocking ADR violations\n');
  process.exit(0);
} else {
  console.log('\n❌ FAIL — ADR violations must be resolved before merge\n');
  console.log('Reference: DECISIONS.md + REPO-CONVENTIONS.md\n');
  process.exit(1);
}
