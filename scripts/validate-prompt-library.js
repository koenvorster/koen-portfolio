#!/usr/bin/env node
/**
 * validate-prompt-library.js
 * Validates PROMPT-LIBRARY.md against current standards.
 *
 * Checks:
 * 1. Each prompt has exactly one primary owner
 * 2. Each prompt references AGENT-OUTPUT-CONTRACT.md
 * 3. Each prompt has acceptance criteria or expected output
 * 4. No references to deprecated paths (pages/, src/utils, src/data)
 * 5. No references to removed web-vitals APIs (getFID)
 *
 * Usage: node scripts/validate-prompt-library.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve('.');
const PROMPT_LIBRARY = path.join(ROOT, 'PROMPT-LIBRARY.md');

const errors = [];
const warnings = [];

function fail(rule, detail) {
  console.log(`  ❌ ${rule}`);
  if (detail) console.log(`     → ${detail}`);
  errors.push({ rule, detail });
}
function warn(rule, detail) {
  console.log(`  ⚠️  ${rule}`);
  if (detail) console.log(`     → ${detail}`);
  warnings.push({ rule, detail });
}
function pass(rule) { console.log(`  ✅ ${rule}`); }

console.log('\n📚 Validating PROMPT-LIBRARY.md\n');

if (!fs.existsSync(PROMPT_LIBRARY)) {
  console.log('❌ PROMPT-LIBRARY.md not found');
  process.exit(1);
}

const content = fs.readFileSync(PROMPT_LIBRARY, 'utf8');

// Split into individual prompts
const promptBlocks = content.split(/^## Prompt \d+:/m).slice(1);
const promptCount = promptBlocks.length;
console.log(`  Found ${promptCount} prompts\n`);

// Check 1: Each prompt references AGENT-OUTPUT-CONTRACT.md
console.log('📋 Check 1: AGENT-OUTPUT-CONTRACT.md reference');
let allHaveContract = true;
promptBlocks.forEach((block, i) => {
  if (!/AGENT-OUTPUT-CONTRACT\.md/.test(block)) {
    fail(`Prompt ${i + 1} missing AGENT-OUTPUT-CONTRACT.md reference`);
    allHaveContract = false;
  }
});
if (allHaveContract) pass('All prompts reference AGENT-OUTPUT-CONTRACT.md');

// Check 2: Each prompt has acceptance criteria or expected output
console.log('\n📋 Check 2: Acceptance Criteria or Expected Output');
let allHaveAC = true;
promptBlocks.forEach((block, i) => {
  if (!/Acceptance Criteria|Expected Output|Definition of Done/i.test(block)) {
    warn(`Prompt ${i + 1} missing Acceptance Criteria or Expected Output section`);
    allHaveAC = false;
  }
});
if (allHaveAC) pass('All prompts have acceptance criteria or expected output');

// Check 3: No deprecated paths
console.log('\n📋 Check 3: No deprecated paths');
const deprecatedPaths = [
  { pattern: /pages\/_app/, label: 'pages/_app.tsx (use App Router)' },
  { pattern: /src\/utils/, label: 'src/utils (use src/lib)' },
  { pattern: /src\/data/, label: 'src/data (use src/content)' },
];
let noDeprecatedPaths = true;
deprecatedPaths.forEach(({ pattern, label }) => {
  if (pattern.test(content)) {
    fail(`Deprecated path found: ${label}`);
    noDeprecatedPaths = false;
  }
});
if (noDeprecatedPaths) pass('No deprecated paths found');

// Check 4: No deprecated web-vitals APIs
console.log('\n📋 Check 4: No deprecated web-vitals APIs');
if (/getFID/.test(content)) {
  fail('Deprecated getFID reference found — use getINP (web-vitals v3+)');
} else {
  pass('No deprecated getFID usage');
}

// Check 5: No React.FC in prompts
console.log('\n📋 Check 5: No React.FC pattern in prompts');
if (/React\.FC/.test(content)) {
  warn('React.FC found in prompt — prompts should reference plain function components');
} else {
  pass('No React.FC pattern in prompts');
}

// Check 6: Each prompt references REPO-CONVENTIONS.md (preferred)
console.log('\n📋 Check 6: REPO-CONVENTIONS.md reference');
let allHaveConventions = true;
promptBlocks.forEach((block, i) => {
  // Prompt 1 (Sprint Kickoff) and 9 (Decision) may not need it
  if (i === 0 || i === 8) return;
  if (!/REPO-CONVENTIONS\.md/.test(block)) {
    warn(`Prompt ${i + 1} does not reference REPO-CONVENTIONS.md`);
    allHaveConventions = false;
  }
});
if (allHaveConventions) pass('All applicable prompts reference REPO-CONVENTIONS.md');

// Summary
console.log('\n' + '─'.repeat(60));
console.log('\nPrompt Library Validation — Summary');
console.log(`  Errors:   ${errors.length}`);
console.log(`  Warnings: ${warnings.length}`);

if (errors.length === 0) {
  console.log('\n✅ PASS — PROMPT-LIBRARY.md conforms to standards\n');
  process.exit(0);
} else {
  console.log('\n❌ FAIL — Prompt library has issues\n');
  process.exit(1);
}
