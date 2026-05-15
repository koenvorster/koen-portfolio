#!/usr/bin/env node
/**
 * validate-agent-output.js
 * Validates that an agent response conforms to AGENT-OUTPUT-CONTRACT.md.
 *
 * Usage:
 *   node scripts/validate-agent-output.js "<agent output text>"
 *   echo "Status: PASS\nOwner: ..." | node scripts/validate-agent-output.js
 *   node scripts/validate-agent-output.js --file path/to/output.txt
 */

const fs = require('fs');
const path = require('path');

// ── Required sections (exact label match) ──────────────────────────────────
const REQUIRED_SECTIONS = [
  'Status',
  'Owner',
  'Scope',
  'Summary',
  'Files Affected',
  'Validation Run',
  'Findings',
  'Blockers',
  'Risks',
  'Recommended Next Step',
];

const VALID_STATUS_VALUES = ['PASS', 'FAIL', 'BLOCKED', 'INFO'];
const VALID_SEVERITY_VALUES = ['critical', 'major', 'minor', 'note'];

// ── Read input ──────────────────────────────────────────────────────────────
function readInput() {
  const args = process.argv.slice(2);

  if (args.includes('--file')) {
    const fileIndex = args.indexOf('--file');
    const filePath = args[fileIndex + 1];
    if (!filePath) {
      console.error('ERROR: --file requires a path argument');
      process.exit(1);
    }
    return fs.readFileSync(path.resolve(filePath), 'utf8');
  }

  if (args.length > 0 && !args[0].startsWith('--')) {
    return args[0];
  }

  // Read from stdin (cross-platform)
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => (data += chunk));
    process.stdin.on('end', () => resolve(data));
  });
}

// ── Validators ──────────────────────────────────────────────────────────────
function validateSections(text) {
  const errors = [];
  const warnings = [];

  for (const section of REQUIRED_SECTIONS) {
    const regex = new RegExp(`^${section}:`, 'm');
    if (!regex.test(text)) {
      errors.push(`Missing required section: "${section}:"`);
    }
  }

  return { errors, warnings };
}

function validateStatus(text) {
  const errors = [];
  const match = text.match(/^Status:\s*(.+)$/m);

  if (!match) {
    errors.push('Status section found but no value detected');
    return { errors };
  }

  const value = match[1].trim();
  if (!VALID_STATUS_VALUES.includes(value)) {
    errors.push(
      `Invalid Status value: "${value}". Must be one of: ${VALID_STATUS_VALUES.join(', ')}`
    );
  }

  return { errors };
}

function validateSeverities(text) {
  const warnings = [];
  const severityMatches = text.matchAll(/severity:\s*(\S+)/gi);

  for (const match of severityMatches) {
    const value = match[1].trim().toLowerCase().replace(/[^a-z]/g, '');
    if (!VALID_SEVERITY_VALUES.includes(value)) {
      warnings.push(
        `Unknown severity value: "${match[1]}". Expected: ${VALID_SEVERITY_VALUES.join(', ')}`
      );
    }
  }

  return { warnings };
}

function validateFindingsStructure(text) {
  const warnings = [];

  // Check if Findings section has content beyond "none"
  const findingsMatch = text.match(/Findings:([\s\S]*?)(?=Blockers:|$)/i);
  if (findingsMatch) {
    const findingsContent = findingsMatch[1].trim();
    if (findingsContent && findingsContent.toLowerCase() !== 'none') {
      // Each finding should have all 5 fields
      const findingBlocks = findingsContent.split(/(?=- severity:)/i);
      for (const block of findingBlocks) {
        if (!block.trim()) continue;
        const requiredFindingFields = ['severity', 'area', 'issue', 'evidence', 'required fix'];
        for (const field of requiredFindingFields) {
          if (!new RegExp(`${field}:`, 'i').test(block)) {
            warnings.push(`Finding block missing field: "${field}"`);
          }
        }
      }
    }
  }

  return { warnings };
}

function validateBlockersStructure(text) {
  const warnings = [];

  const blockersMatch = text.match(/Blockers:([\s\S]*?)(?=Risks:|$)/i);
  if (blockersMatch) {
    const blockersContent = blockersMatch[1].trim();
    if (blockersContent && blockersContent.toLowerCase() !== 'none') {
      const blockerBlocks = blockersContent.split(/(?=- blocker:)/i);
      for (const block of blockerBlocks) {
        if (!block.trim()) continue;
        const requiredBlockerFields = ['blocker', 'owner', 'unblock condition'];
        for (const field of requiredBlockerFields) {
          if (!new RegExp(`${field}:`, 'i').test(block)) {
            warnings.push(`Blocker block missing field: "${field}"`);
          }
        }
      }
    }
  }

  return { warnings };
}

// ── Main ────────────────────────────────────────────────────────────────────
function validate(text) {
  const allErrors = [];
  const allWarnings = [];

  const sections = validateSections(text);
  allErrors.push(...sections.errors);
  allWarnings.push(...sections.warnings);

  const status = validateStatus(text);
  allErrors.push(...status.errors);

  const severities = validateSeverities(text);
  allWarnings.push(...severities.warnings);

  const findings = validateFindingsStructure(text);
  allWarnings.push(...findings.warnings);

  const blockers = validateBlockersStructure(text);
  allWarnings.push(...blockers.warnings);

  return { errors: allErrors, warnings: allWarnings };
}

async function main() {
  let input;
  try {
    input = await readInput();
  } catch (e) {
    console.error('ERROR: Could not read input:', e.message);
    process.exit(1);
  }

  if (!input || !input.trim()) {
    console.error('ERROR: Empty input. Provide agent output text.');
    process.exit(1);
  }

  const { errors, warnings } = validate(input);

  const totalIssues = errors.length + warnings.length;

  if (totalIssues === 0) {
    console.log('✅ PASS — Agent output conforms to AGENT-OUTPUT-CONTRACT.md');
    process.exit(0);
  }

  if (errors.length > 0) {
    console.log(`\n❌ FAIL — ${errors.length} error(s) found:\n`);
    errors.forEach((e, i) => console.log(`  ${i + 1}. ERROR: ${e}`));
  }

  if (warnings.length > 0) {
    console.log(`\n⚠️  ${warnings.length} warning(s):\n`);
    warnings.forEach((w, i) => console.log(`  ${i + 1}. WARN: ${w}`));
  }

  console.log('\nReference: AGENT-OUTPUT-CONTRACT.md');

  // Exit 1 only on hard errors, not warnings
  process.exit(errors.length > 0 ? 1 : 0);
}

main();
