#!/usr/bin/env node
/**
 * check-repo-conventions.js
 * Validates naming, structure, and coding conventions from REPO-CONVENTIONS.md.
 *
 * Usage:
 *   node scripts/check-repo-conventions.js
 *   node scripts/check-repo-conventions.js --strict   (warnings become errors)
 *
 * Exit codes:
 *   0 = all conventions satisfied
 *   1 = violations found
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve('.');
const SRC = path.join(ROOT, 'src');
const STRICT = process.argv.includes('--strict');

const violations = [];
const warnings = [];

function pass(rule, msg) { console.log(`  ✅ ${rule}: ${msg}`); }
function fail(rule, msg, detail) {
  console.log(`  ❌ ${rule}: ${msg}`);
  if (detail) console.log(`     → ${detail}`);
  violations.push({ rule, msg, detail });
}
function warn(rule, msg, detail) {
  console.log(`  ⚠️  ${rule}: ${msg}`);
  if (detail) console.log(`     → ${detail}`);
  if (STRICT) violations.push({ rule, msg, detail });
  else warnings.push({ rule, msg, detail });
}

function dirExists(p) {
  try { return fs.statSync(p).isDirectory(); } catch { return false; }
}

function getAllFiles(dir, ext = []) {
  const results = [];
  if (!dirExists(dir)) return results;
  function walk(current) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
        walk(full);
      } else if (entry.isFile()) {
        if (ext.length === 0 || ext.some(e => entry.name.endsWith(e))) {
          results.push(full);
        }
      }
    }
  }
  walk(dir);
  return results;
}

function readFile(p) {
  try { return fs.readFileSync(p, 'utf8'); } catch { return ''; }
}

// ── 1. Folder Structure ───────────────────────────────────────────────────────
console.log('\n📁 Folder Structure');

if (!dirExists(SRC)) {
  warn('STRUCTURE', 'src/ not found — app not yet initialized');
} else {
  const requiredDirs = ['app', 'components', 'content', 'lib', 'hooks', 'types', 'styles', 'tests'];
  for (const dir of requiredDirs) {
    const full = path.join(SRC, dir);
    dirExists(full)
      ? pass('STRUCTURE', `src/${dir} exists`)
      : warn('STRUCTURE', `src/${dir} missing`, `Create src/${dir}/ per REPO-CONVENTIONS.md`);
  }

  const forbiddenDirs = ['utils', 'data', 'pages'];
  for (const dir of forbiddenDirs) {
    dirExists(path.join(SRC, dir))
      ? fail('STRUCTURE', `src/${dir} forbidden`, `Rename: src/utils→src/lib, src/data→src/content, pages→src/app`)
      : pass('STRUCTURE', `No forbidden src/${dir}`);
  }

  const componentSubDirs = ['common', 'sections', 'forms', 'ui'];
  const compDir = path.join(SRC, 'components');
  if (dirExists(compDir)) {
    for (const sub of componentSubDirs) {
      dirExists(path.join(compDir, sub))
        ? pass('STRUCTURE', `src/components/${sub} exists`)
        : warn('STRUCTURE', `src/components/${sub} missing`, 'Create subdirectory per convention');
    }
  }
}

// ── 2. Component File Naming (PascalCase) ────────────────────────────────────
console.log('\n🔤 Component Naming (PascalCase)');

const componentsDir = path.join(SRC, 'components');
if (dirExists(componentsDir)) {
  const tsxFiles = getAllFiles(componentsDir, ['.tsx']);
  const nonPascal = tsxFiles.filter(f => {
    const base = path.basename(f, '.tsx');
    return !/^[A-Z]/.test(base) && !base.startsWith('index');
  });
  if (nonPascal.length > 0) {
    fail('NAMING', 'Non-PascalCase component files found',
      nonPascal.map(f => path.relative(ROOT, f)).join(', '));
  } else if (tsxFiles.length > 0) {
    pass('NAMING', `All ${tsxFiles.length} component files are PascalCase`);
  } else {
    warn('NAMING', 'No component files found yet');
  }
}

// ── 3. Hook Naming (useX.ts / useX.tsx) ─────────────────────────────────────
console.log('\n🪝 Hook Naming (use-prefix)');

const hooksDir = path.join(SRC, 'hooks');
if (dirExists(hooksDir)) {
  const hookFiles = getAllFiles(hooksDir, ['.ts', '.tsx']);
  const nonHook = hookFiles.filter(f => {
    const base = path.basename(f).replace(/\.(tsx?|test\.tsx?)$/, '');
    return !base.startsWith('use') && !base.startsWith('index');
  });
  if (nonHook.length > 0) {
    fail('NAMING', 'Hook files missing use-prefix',
      nonHook.map(f => path.relative(ROOT, f)).join(', '));
  } else if (hookFiles.length > 0) {
    pass('NAMING', `All ${hookFiles.length} hook files start with 'use'`);
  } else {
    warn('NAMING', 'No hook files found yet');
  }
}

// ── 4. No React.FC ───────────────────────────────────────────────────────────
console.log('\n⚛️  No React.FC');

if (dirExists(SRC)) {
  const allTsx = getAllFiles(SRC, ['.tsx', '.ts'])
    .filter(f => !f.includes('node_modules') && !f.includes('.test.'));
  const reactFCFiles = allTsx.filter(f => /React\.FC[<\s]/.test(readFile(f)));
  if (reactFCFiles.length > 0) {
    fail('COMPONENT', 'React.FC usage found — use plain function components',
      reactFCFiles.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('COMPONENT', 'No React.FC usage found');
  }
}

// ── 5. Server/Client Component Policy ────────────────────────────────────────
console.log('\n🖥️  Server/Client Component Policy');

if (dirExists(componentsDir)) {
  const tsxFiles = getAllFiles(componentsDir, ['.tsx']);
  const clientComponents = tsxFiles.filter(f => /^['"]use client['"]/.test(readFile(f)));
  const total = tsxFiles.length;
  if (total > 0) {
    const pct = Math.round((clientComponents.length / total) * 100);
    if (pct > 50) {
      warn('RSC-POLICY', `${pct}% of components are Client Components — prefer Server Components`,
        'Only mark components with interactivity, browser APIs, or animation as \'use client\'');
    } else {
      pass('RSC-POLICY', `Client Component ratio: ${pct}% (${clientComponents.length}/${total})`);
    }
  }
}

// ── 6. Content not hardcoded in components ───────────────────────────────────
console.log('\n📦 Content in src/content only');

if (dirExists(componentsDir)) {
  const hardcodedPatterns = [
    /projects\s*=\s*\[/,
    /skills\s*=\s*\[/,
    /const\s+profile\s*=\s*\{/,
    // Only flag data arrays/objects, not display text. "Koen Vorsters" as JSX display is acceptable.
  ];
  const tsxFiles = getAllFiles(componentsDir, ['.tsx', '.ts']);
  const hardcodedFiles = tsxFiles.filter(f => {
    const content = readFile(f);
    return hardcodedPatterns.some(p => p.test(content));
  });
  if (hardcodedFiles.length > 0) {
    fail('CONTENT', 'Portfolio data hardcoded in components — move to src/content/',
      hardcodedFiles.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('CONTENT', 'No hardcoded portfolio content in components');
  }
}

// ── 7. Tailwind only (no inline styles except motion) ────────────────────────
console.log('\n🎨 Styling: Tailwind only');

if (dirExists(componentsDir)) {
  const tsxFiles = getAllFiles(componentsDir, ['.tsx']);
  const inlineStyleFiles = tsxFiles.filter(f => {
    const content = readFile(f);
    // Allow motion/framer inline styles (transform, opacity)
    return /style=\{\{(?![^}]*(?:opacity|transform|x:|y:|scale|rotate))/.test(content);
  });
  if (inlineStyleFiles.length > 0) {
    warn('STYLING', 'Non-motion inline styles detected',
      inlineStyleFiles.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('STYLING', 'No forbidden inline styles');
  }
}

// ── 8. Accessibility: one h1 per page ────────────────────────────────────────
console.log('\n♿ Accessibility: heading structure');

const appDir = path.join(SRC, 'app');
if (dirExists(appDir)) {
  const pageFiles = getAllFiles(appDir, ['.tsx']).filter(f => path.basename(f) === 'page.tsx');
  for (const pageFile of pageFiles) {
    const content = readFile(pageFile);
    const h1Count = (content.match(/<h1[\s>]/g) || []).length;
    const relPath = path.relative(ROOT, pageFile);
    if (h1Count === 0) {
      warn('A11Y', `No <h1> in ${relPath}`, 'Add one clear page-level h1');
    } else if (h1Count > 1) {
      fail('A11Y', `Multiple <h1> (${h1Count}) in ${relPath}`, 'Each page must have exactly one h1');
    } else {
      pass('A11Y', `Single h1 in ${relPath}`);
    }
  }
}

// ── 9. TypeScript: no any ────────────────────────────────────────────────────
console.log('\n🔷 TypeScript: no explicit any');

if (dirExists(SRC)) {
  const allTs = getAllFiles(SRC, ['.ts', '.tsx'])
    .filter(f => !f.includes('.test.') && !f.includes('node_modules'));
  const anyFiles = allTs.filter(f => /:\s*any\b|as\s+any\b/.test(readFile(f)));
  if (anyFiles.length > 0) {
    warn('TYPESCRIPT', `Explicit 'any' found in ${anyFiles.length} file(s)`,
      anyFiles.map(f => path.relative(ROOT, f)).join(', '));
  } else {
    pass('TYPESCRIPT', 'No explicit any found');
  }
}

// ── Summary ──────────────────────────────────────────────────────────────────
console.log('\n' + '─'.repeat(60));
console.log('\nRepo Conventions Check — Summary');
console.log(`  Violations: ${violations.length}${STRICT ? ' (strict mode: warnings included)' : ''}`);
console.log(`  Warnings:   ${warnings.length}`);

if (violations.length === 0) {
  console.log('\n✅ PASS — All conventions satisfied\n');
  process.exit(0);
} else {
  console.log('\n❌ FAIL — Convention violations found\n');
  console.log('Reference: REPO-CONVENTIONS.md\n');
  process.exit(1);
}
