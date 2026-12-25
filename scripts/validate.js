#!/usr/bin/env node
/**
 * OWASP GenAI Crosswalk — Content Validator
 *
 * Checks all mapping files for structural integrity, internal link
 * resolution, bidirectional cross-references, naming conventions,
 * and changelog presence.
 *
 * Usage:
 *   node scripts/validate.js           # full validation
 *   node scripts/validate.js --quick   # skip cross-ref check
 *   node scripts/validate.js --file agentic-top10/Agentic_SAMM.md
 *
 * Exit codes:
 *   0 — all checks passed
 *   1 — one or more checks failed
 */

'use strict';

const fs   = require('fs');
const path = require('path');
const crossrefs = require('./crossrefs');

// ─── Configuration ────────────────────────────────────────────────────────────

const ROOT = path.resolve(__dirname, '..');

const { MAPPING_FOLDERS } = crossrefs;

// Every mapping file must contain these heading patterns (case-insensitive)
const REQUIRED_SECTIONS = [
  /^#\s+.+×.+|^#\s+.+—.+/m,           // H1 title with × or —
  /^##\s+why\s+/im,                      // Why [framework] section
  /^##\s+quick.?reference/im,            // Quick-reference summary
  /^##\s+(audience|target audience)/im,  // Audience tags
  /^###\s+.*(01|ASI01|LLM01|DSGAI01)/im,// At least one detailed entry (first entry)
  /^##\s+references/im,                  // References section
  /^##\s+changelog/im,                   // Changelog section
];

// Naming convention: SourceList_Framework.md
// Valid prefixes
const VALID_PREFIXES = {
  'llm-top10':     /^LLM_/,
  'agentic-top10': /^Agentic_/,
  'dsgai-2026':    /^DSGAI_/,
  'ast-top10':     /^AST_/,
};

// Known valid cross-reference IDs
const VALID_IDS = {
  llm:     Array.from({length: 10}, (_, i) => `LLM${String(i+1).padStart(2,'0')}`),
  agentic: Array.from({length: 10}, (_, i) => `ASI${String(i+1).padStart(2,'0')}`),
  dsgai:   Array.from({length: 21}, (_, i) => `DSGAI${String(i+1).padStart(2,'0')}`),
  ast:     Array.from({length: 10}, (_, i) => `AST${String(i+1).padStart(2,'0')}`),
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

let errors   = 0;
let warnings = 0;
const results = [];

function fail(file, msg) {
  errors++;
  results.push({ level: 'ERROR', file, msg });
}

function warn(file, msg) {
  warnings++;
  results.push({ level: 'WARN', file, msg });
}

function pass(file, msg) {
  results.push({ level: 'OK', file, msg });
}

function relPath(p) {
  return path.relative(ROOT, p).replace(/\\/g, '/');
}

// ─── Checks ───────────────────────────────────────────────────────────────────

/**
 * 1. Naming convention
 */
function checkNaming(folder, filename) {
  const pattern = VALID_PREFIXES[folder];
  if (!pattern.test(filename)) {
    fail(
      `${folder}/${filename}`,
      `Naming violation: expected prefix matching ${pattern} (got "${filename}")`
    );
    return false;
  }
  return true;
}

/**
 * 2. Required sections
 */
function checkSections(filePath, content) {
  const rel = relPath(filePath);
  let ok = true;
  for (const pattern of REQUIRED_SECTIONS) {
    if (!pattern.test(content)) {
      fail(rel, `Missing required section matching: ${pattern}`);
      ok = false;
    }
  }
  if (ok) pass(rel, 'All required sections present');
  return ok;
}

/**
 * 3. Internal links — markdown links pointing to .md files must resolve
 */
function checkInternalLinks(filePath, content) {
  const rel   = relPath(filePath);
  const dir   = path.dirname(filePath);
  const linkRe = /\[([^\]]*)\]\(([^)]+)\)/g;
  let match;
  let broken = 0;

  while ((match = linkRe.exec(content)) !== null) {
    const href = match[2].split('#')[0]; // strip anchor
    // Only check relative .md links (not http, not anchors-only)
    if (!href || href.startsWith('http') || href.startsWith('mailto')) continue;
    if (!href.endsWith('.md')) continue;

    const target = path.resolve(dir, href);
    if (!fs.existsSync(target)) {
      fail(rel, `Broken internal link: [${match[1]}](${match[2]})`);
      broken++;
    }
  }

  if (broken === 0) pass(rel, 'All internal .md links resolve');
  return broken === 0;
}

/**
 * 4. Changelog entry — must have at least one dated entry
 */
function checkChangelog(filePath, content) {
  const rel = relPath(filePath);
  // Look for a date pattern in the changelog section
  const changelogSection = content.match(/## changelog[\s\S]*/i);
  if (!changelogSection) {
    fail(rel, 'No changelog section found');
    return false;
  }
  const datePattern = /\d{4}-\d{2}-\d{2}/;
  if (!datePattern.test(changelogSection[0])) {
    warn(rel, 'Changelog section found but no dated entry (YYYY-MM-DD format)');
    return false;
  }
  pass(rel, 'Changelog has dated entry');
  return true;
}

/**
 * 5. License header — must have CC BY-SA 4.0 declaration
 */
function checkHeader(filePath, content) {
  const rel = relPath(filePath);
  if (!content.includes('CC BY-SA 4.0')) {
    warn(rel, 'Missing CC BY-SA 4.0 license declaration in header');
    return false;
  }
  return true;
}

/**
 * 6. Cross-reference format — any ASI/LLM/DSGAI IDs mentioned must be valid
 */
function checkCrossRefFormat(filePath, content) {
  const rel = relPath(filePath);
  const idRe = /\b(LLM\d{2}|ASI\d{2}|DSGAI\d{2}|AST\d{2})\b/g;
  let match;
  let invalid = 0;
  const allValid = [
    ...VALID_IDS.llm,
    ...VALID_IDS.agentic,
    ...VALID_IDS.dsgai,
    ...VALID_IDS.ast,
  ];

  while ((match = idRe.exec(content)) !== null) {
    const id = match[1];
    if (!allValid.includes(id)) {
      fail(rel, `Invalid vulnerability ID referenced: ${id}`);
      invalid++;
    }
  }

  if (invalid === 0) pass(rel, 'All referenced vulnerability IDs are valid');
  return invalid === 0;
}

/**
 * 7. Bidirectional cross-references
 *    If file A mentions "See also: Agentic_FOO.md", then Agentic_FOO.md
 *    should mention a link back to the source file or its parent source list.
 *
 *    This is a best-effort soft check (warn, not fail) because patterns vary.
 *
 *    The link graph lives in scripts/crossrefs.js, shared with
 *    scripts/backrefs.js, which writes the missing back-references into
 *    generated `<!-- backrefs:start -->` blocks. The full content is read
 *    here, so a link inside such a block satisfies this check.
 */
function checkBidirectional(allFiles) {
  const crossRefMap = crossrefs.buildCrossRefMap(allFiles);
  const oneWay = crossrefs.findOneWayLinks(ROOT, allFiles, crossRefMap);
  for (const { from, to } of oneWay) {
    warn(
      relPath(from),
      `One-way link to ${relPath(to)} — consider adding a back-reference ` +
        '(between mapping files, `node scripts/backrefs.js` writes it)'
    );
  }
  return oneWay.length;
}

// ─── CROSSREF.md check ───────────────────────────────────────────────────────

/**
 * 8. CROSSREF.md must mention all LLM, ASI, and DSGAI IDs
 */
function checkCrossRefFile() {
  const crossRefPath = path.join(ROOT, 'CROSSREF.md');
  if (!fs.existsSync(crossRefPath)) {
    fail('CROSSREF.md', 'File does not exist');
    return;
  }

  const content = fs.readFileSync(crossRefPath, 'utf8');
  const missing = [];

  for (const id of [...VALID_IDS.llm, ...VALID_IDS.agentic, ...VALID_IDS.dsgai, ...VALID_IDS.ast]) {
    if (!content.includes(id)) missing.push(id);
  }

  if (missing.length === 0) {
    pass('CROSSREF.md', 'All vulnerability IDs present');
  } else {
    warn('CROSSREF.md', `Missing vulnerability IDs: ${missing.join(', ')}`);
  }
}

// ─── README count consistency ─────────────────────────────────────────────────

/**
 * 9. README.md badge counts must match actual file counts
 */
function checkReadmeCounts() {
  const readmePath = path.join(ROOT, 'README.md');
  if (!fs.existsSync(readmePath)) {
    fail('README.md', 'File does not exist');
    return;
  }

  const content = fs.readFileSync(readmePath, 'utf8');

  // Count actual mapping files
  let actual = 0;
  for (const folder of MAPPING_FOLDERS) {
    const dir = path.join(ROOT, folder);
    if (fs.existsSync(dir)) {
      actual += fs.readdirSync(dir)
        .filter(f => f.endsWith('.md') && f.toLowerCase() !== 'readme.md').length;
    }
  }

  // Extract badge count from README
  const badgeMatch = content.match(/mapping%20files-(\d+)-brightgreen/);
  if (!badgeMatch) {
    warn('README.md', 'Could not find mapping-files badge to verify count');
    return;
  }

  const badgeCount = parseInt(badgeMatch[1], 10);
  if (badgeCount !== actual) {
    fail(
      'README.md',
      `Badge says ${badgeCount} mapping files but found ${actual} on disk`
    );
  } else {
    pass('README.md', `Mapping file count consistent: ${actual}`);
  }
}

// ─── Shared resources check ───────────────────────────────────────────────────

/**
 * 10. Required shared files must exist
 */
function checkSharedResources() {
  const required = [
    'shared/RECIPES.md',
    'shared/TOOLS.md',
    'shared/GLOSSARY.md',
    'shared/SEVERITY.md',
    'data/schema.json',
    'CROSSREF.md',
    'CONTRIBUTING.md',
    'CHANGELOG.md',
    'README.md',
  ];

  for (const rel of required) {
    const fp = path.join(ROOT, rel);
    if (!fs.existsSync(fp)) {
      fail(rel, 'Required file is missing');
    } else {
      pass(rel, 'Exists');
    }
  }
}

// ─── Framework version drift ──────────────────────────────────────────────────

/**
 * 16. A mapped framework version that has fallen behind upstream.
 *
 * ASVS 4.0.3 sat in this repo while 5.0.0 shipped, and nothing said so. The
 * whole point of pinning `framework_version` on a mapping is that the rot
 * becomes visible rather than silent.
 *
 * Warns rather than fails: a divergence is a real state of the world, not a
 * defect in the commit that surfaced it. Closing it means re-mapping, which is
 * human work.
 *
 * A framework with no confirmed `current_version` is not counted — an unchecked
 * upstream is a gap in the source file, reported by `npm run watch`.
 */
function checkFrameworkVersions() {
  const p = path.join(ROOT, 'data', 'framework-sources.json');
  if (!fs.existsSync(p)) return true;

  const doc = JSON.parse(fs.readFileSync(p, 'utf8'));
  const diverged = [];
  let unchecked = 0;

  for (const [key, f] of Object.entries(doc.frameworks || {})) {
    if (!f.current_version) { unchecked++; continue; }
    if (f.current_version !== f.mapped_version) {
      diverged.push(`${f.name || key}: mapped ${f.mapped_version}, upstream ${f.current_version}`);
    }
  }

  for (const d of diverged) {
    warn('Framework currency', `${d} — mappings are against the older release`);
  }
  if (!diverged.length) {
    pass('Framework currency', `No confirmed divergence (${unchecked} framework(s) unchecked)`);
  }
  return true;
}

// ─── CROSSREF framework guard ─────────────────────────────────────────────────

/**
 * 15. Every framework named in CROSSREF's navigation column must be mappable.
 *
 * CROSSREF is the index: "follow the row to see which framework files cover it."
 * Naming a framework there that has no registry and no mapping file promises a
 * destination that does not exist. Five did — MITRE ATT&CK, ISO 27701,
 * CycloneDX ML-BOM, BSIMM, COBIT — and they are now footnoted under
 * "Referenced but not yet mapped" instead.
 *
 * The footnote table is deliberately exempt: it exists to name the gaps.
 */
function checkCrossRefFrameworks() {
  const crossref = path.join(ROOT, 'CROSSREF.md');
  if (!fs.existsSync(crossref)) return true;

  const known = new Set();
  const fwDir = path.join(ROOT, 'data', 'frameworks');
  if (fs.existsSync(fwDir)) {
    for (const f of fs.readdirSync(fwDir).filter((n) => n.endsWith('.json'))) {
      const reg = JSON.parse(fs.readFileSync(path.join(fwDir, f), 'utf8'));
      for (const v of [reg.name, reg.short_name, reg.id]) if (v) known.add(v.toLowerCase());
    }
  }

  const content = fs.readFileSync(crossref, 'utf8');
  const lines = content.split('\n');
  // Scope to the cross-reference table itself. The file carries other
  // five-column tables — the AST index uses column 4 for MAESTRO layers — and
  // an unscoped check reads those values as framework names.
  const tableAt = lines.findIndex((l) => /^##\s+Cross-reference table/i.test(l));
  // Any subsequent heading ends the scope, including an h3 — the AST index sits
  // under one, before the next h2.
  const tableEnd = lines.findIndex((l, i) => i > tableAt && /^#{2,6}\s/.test(l));

  const unknown = new Set();
  lines.forEach((line, i) => {
    if (tableAt === -1 || i < tableAt) return;
    if (tableEnd !== -1 && i >= tableEnd) return;
    if (!line.startsWith('|') || line.split('|').length < 6) return;
    const col = line.split('|')[4];
    if (/primary frameworks/i.test(col) || /^[\s-]*$/.test(col)) return;

    for (const raw of col.split('·')) {
      const tok = raw.trim().replace(/\*\*/g, '');
      if (!tok || tok === '—') continue;
      // a token matches if any registry name/short name shares its opening word
      const head = tok.toLowerCase().split(/[\s/]/)[0];
      const ok = [...known].some((k) => k.startsWith(head) || head.startsWith(k.split(/[\s/]/)[0]));
      if (!ok) unknown.add(tok);
    }
  });

  if (unknown.size) {
    for (const u of unknown) {
      fail('CROSSREF.md',
        `"${u}" is named in the navigation column but has no registry in data/frameworks/. ` +
        'Map it, or move it to "Referenced but not yet mapped".');
    }
    return false;
  }
  pass('CROSSREF.md', 'Every framework in the navigation column has a registry');
  return true;
}

// ─── Density guard ────────────────────────────────────────────────────────────

/**
 * 14. Controls that map to most of the list.
 *
 * A control asserted against the majority of entries discriminates nothing and
 * inflates every coverage score that counts it. This raises a single summary
 * warning rather than one per control: the detail belongs in
 * reports/density-violations.md, and 21 individual warnings would drown the
 * existing signal.
 *
 * It warns rather than fails, because the fix is re-curation — deciding whether
 * a control is genuinely cross-cutting or over-mapped is security judgment (C4)
 * and not something this script may do.
 */
const DENSITY_THRESHOLD = 0.40;

function checkDensity() {
  const entryDir = path.join(ROOT, 'data', 'entries');
  if (!fs.existsSync(entryDir)) return true;

  const layerIds = new Set();
  const fwDir = path.join(ROOT, 'data', 'frameworks');
  if (fs.existsSync(fwDir)) {
    for (const f of fs.readdirSync(fwDir).filter((n) => n.endsWith('.json'))) {
      const reg = JSON.parse(fs.readFileSync(path.join(fwDir, f), 'utf8'));
      for (const c of reg.controls || []) {
        if (c.kind === 'layer') layerIds.add(reg.name + ' ' + c.control_id);
      }
    }
  }

  const files = fs.readdirSync(entryDir).filter((n) => n.endsWith('.json'));
  const hits = new Map();
  for (const f of files) {
    const entry = JSON.parse(fs.readFileSync(path.join(entryDir, f), 'utf8'));
    for (const m of entry.mappings || []) {
      const key = m.framework + ' ' + m.control_id;
      if (!hits.has(key)) hits.set(key, { entries: new Set(), broad: false });
      hits.get(key).entries.add(entry.id);
      if (m.broad_applicability === true) hits.get(key).broad = true;
    }
  }

  const undeclared = [...hits.entries()].filter(
    ([key, r]) =>
      r.entries.size / files.length > DENSITY_THRESHOLD && !r.broad && !layerIds.has(key),
  );

  if (undeclared.length) {
    warn('Mapping density',
      undeclared.length + ' control(s) map to more than ' +
      Math.round(DENSITY_THRESHOLD * 100) + '% of entries without broad_applicability — ' +
      'run `npm run density` and see reports/density-violations.md for the list');
  } else {
    pass('Mapping density', 'No control maps to a majority of entries undeclared');
  }
  return true;
}

// ─── Schema v2 guard ──────────────────────────────────────────────────────────

/**
 * 13. Schema-v2 mapping fields must be well-formed where present.
 *
 * Migration is file-by-file, so this does not require the fields — it requires
 * that what exists is valid. Vocabularies follow NIST IR 8278A Rev. 1; see
 * docs/SCHEMA_V2_MIGRATION.md.
 *
 * The one hard rule: a row may not claim review it does not have. `confidence`
 * above `unreviewed` with an empty `reviewed_by` is exactly the false
 * confidence schema v2 exists to prevent, so it fails.
 */
const V2_RELATIONSHIPS = ['equal', 'subset-of', 'superset-of', 'intersects-with', 'not-related-to'];
const V2_RATIONALE_TYPES = ['syntactic', 'semantic', 'functional'];
const V2_CONFIDENCE = ['high', 'medium', 'low', 'unreviewed'];

function checkSchemaV2() {
  const dir = path.join(ROOT, 'data', 'entries');
  if (!fs.existsSync(dir)) return true;

  let violations = 0;
  const seen = { total: 0, typed: 0, reviewed: 0 };

  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.json'))) {
    const entry = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    (entry.mappings || []).forEach((m, i) => {
      const where = `${entry.id} mapping[${i}] ${m.framework}:${m.control_id}`;
      seen.total++;

      const bad = (field, allowed) =>
        m[field] !== undefined && !allowed.includes(m[field]);

      if (bad('relationship', V2_RELATIONSHIPS)) {
        fail('data/entries/' + f, `${where} — relationship "${m.relationship}" is not an OLIR value`);
        violations++;
      }
      if (bad('rationale_type', V2_RATIONALE_TYPES)) {
        fail('data/entries/' + f, `${where} — rationale_type "${m.rationale_type}" is not syntactic|semantic|functional`);
        violations++;
      }
      if (bad('confidence', V2_CONFIDENCE)) {
        fail('data/entries/' + f, `${where} — confidence "${m.confidence}" is not high|medium|low|unreviewed`);
        violations++;
      }
      if (m.confidence && m.confidence !== 'unreviewed' && !(m.reviewed_by || []).length) {
        fail('data/entries/' + f,
          `${where} — confidence "${m.confidence}" but reviewed_by is empty; only a named reviewer may raise confidence`);
        violations++;
      }
      // Strength of Relationship (IR 8278A Rev. 1): an integer 0-10, and like
      // confidence it is a claim about human judgment, so it needs a reviewer.
      if (m.strength !== undefined) {
        if (!Number.isInteger(m.strength) || m.strength < 0 || m.strength > 10) {
          fail('data/entries/' + f, `${where} — strength "${m.strength}" is not an integer 0-10 (IR 8278A Rev. 1)`);
          violations++;
        } else if (!(m.reviewed_by || []).length) {
          fail('data/entries/' + f,
            `${where} — strength ${m.strength} but reviewed_by is empty; only a named reviewer may assert strength`);
          violations++;
        }
      }
      if (m.relationship) seen.typed++;
      if ((m.reviewed_by || []).length) seen.reviewed++;
    });
  }

  if (!violations) {
    pass('Schema v2',
      `${seen.total} mappings — ${seen.typed} with a relationship, ${seen.reviewed} human-reviewed`);
  }
  return violations === 0;
}

// ─── Encoding guard ───────────────────────────────────────────────────────────

/**
 * 12. Catch text mangled by an encoding round-trip.
 *
 * This repository has a mojibake history: arrows (→ ↓ ←) and dashes flattened
 * to a bare '?' or to U+FFFD, and once committed they are invisible in review
 * and survive for years. Sixty-four such arrows were present in the first
 * commit and were still there when this guard was written.
 *
 * Two signatures are checked:
 *   U+FFFD          the replacement character — always corruption
 *   ' ? ' / '? ['   a lone question mark used where an arrow belongs, in a
 *                   heading, a diagram line, or an "A ? B" flow
 *
 * A genuine question inside prose ends the sentence, so it is not preceded by
 * a space; that shape does not match.
 */
const MOJIBAKE_FILES = ['**/*.md'];

function checkEncoding(allFiles, { arrows = true, label = 'markdown content' } = {}) {
  let violations = 0;

  for (const fp of allFiles) {
    const rel = relPath(fp);
    const content = fs.readFileSync(fp, 'utf8');
    const lines = content.split('\n');

    lines.forEach((line, i) => {
      const n = i + 1;
      if (line.includes('�')) {
        fail(rel, `Replacement character (U+FFFD) at line ${n} — text was decoded with the wrong encoding`);
        violations++;
        return;
      }
      if (!arrows) return;
      // An arrow flattened to '?': in a heading, at the start of a diagram
      // line, or between two terms.
      const arrowish =
        /^#{1,6} .*\s\?\s/.test(line) ||
        /^\s*\?\s+[[\w]/.test(line) ||
        /\w\s\?\s\w/.test(line);
      if (arrowish) {
        fail(rel, `Likely mojibake arrow at line ${n}: "${line.trim().slice(0, 70)}"`);
        violations++;
      }
    });
  }

  if (!violations) pass('Encoding', `No mojibake found in ${label}`);
  return violations === 0;
}

// ─── Attribution guard (C1) ───────────────────────────────────────────────────

/**
 * 11. Personal attribution belongs in exactly two places.
 *
 * The project is OWASP-owned, so the maintainer's name and handle appear only
 * in README.md and the webapp About block. Everywhere else — package metadata,
 * licence, provenance stamps, issue templates, translated READMEs — the author
 * is the OWASP GenAI Data Security Initiative.
 *
 * The exemptions below are deliberate and each has a reason. They are not a
 * licence to reintroduce credit; adding a new one needs a maintainer decision.
 */
// Assembled from fragments so this file does not match its own pattern. Writing
// the literal here would either make the guard flag itself or force exempting
// scripts/validate.js, which would blind it to a real leak in its own source.
const ATTRIBUTION_RE = new RegExp(
  ['emmanuel' + 'gjr', 'Emmanuel' + '\\s+' + 'Guilherme'].join('|'),
  'i',
);

const ATTRIBUTION_ALLOWED = [
  'README.md',        // sanctioned credit
  'docs/index.html',  // sanctioned credit — the About view
];

const ATTRIBUTION_EXEMPT = [
  // Access control and review routing, not credit. Rewriting these would
  // silently drop code ownership and reviewer assignment.
  '.github/CODEOWNERS',
  'i18n/WORKFLOW.md',
  // A factual statement of who currently maintains the project. Governance
  // wording is GOV-02's call, not an attribution scrub's.
  'GOVERNANCE.md',
  // Historical record; past releases are not rewritten.
  'CHANGELOG.md',
];

const ATTRIBUTION_SKIP_DIRS = ['node_modules', '.git', 'reports', 'dist', 'coverage'];

function walkFiles(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (ATTRIBUTION_SKIP_DIRS.includes(name)) continue;
    const fp = path.join(dir, name);
    const st = fs.statSync(fp);
    if (st.isDirectory()) walkFiles(fp, out);
    else out.push(fp);
  }
  return out;
}

function checkAttribution() {
  const TEXT_EXT = new Set([
    '.md', '.json', '.js', '.mjs', '.ts', '.html', '.yml', '.yaml',
    '.py', '.sh', '.txt', '.svg',
  ]);
  let violations = 0;

  for (const fp of walkFiles(ROOT)) {
    const rel = path.relative(ROOT, fp).split(path.sep).join('/');
    if (ATTRIBUTION_ALLOWED.includes(rel) || ATTRIBUTION_EXEMPT.includes(rel)) continue;
    if (!TEXT_EXT.has(path.extname(fp))) continue;

    let content;
    try {
      content = fs.readFileSync(fp, 'utf8');
    } catch {
      continue;
    }
    if (!ATTRIBUTION_RE.test(content)) continue;

    const line = content.split('\n').findIndex((l) => ATTRIBUTION_RE.test(l)) + 1;
    fail(
      rel,
      `Personal attribution at line ${line} — C1 allows it only in ` +
        `${ATTRIBUTION_ALLOWED.join(' and ')}. Use "OWASP GenAI Data Security Initiative".`,
    );
    violations++;
  }

  if (!violations) pass('C1 attribution', 'Personal attribution confined to README.md and the About block');
  return violations === 0;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

function collectMappingFiles(targetFile) {
  if (targetFile) {
    const fp = path.join(ROOT, targetFile);
    return fs.existsSync(fp) ? [fp] : [];
  }

  // Shared with scripts/backrefs.js, so both see the same set of files.
  return crossrefs.collectMappingFiles(ROOT);
}

// ─── MAESTRO layer-name guard ─────────────────────────────────────────

/**
 * 19. The seven MAESTRO layer ids must mean the same thing everywhere.
 *
 * `data/frameworks/maestro.json` once named L4/L5/L7 "Tools and Integration",
 * "Deployment Infrastructure" and "Interaction and User Interface", while the
 * three MAESTRO mapping files named the same ids "Deployment & Infrastructure",
 * "Evaluation & Observability" and "Agent Ecosystem". Same ids, different
 * meanings — so a mapping row and a registry lookup disagreed about which layer
 * had been mapped, silently.
 *
 * The mapping file is the source of truth here: it reproduces the CSA table in
 * full, it is what a reader sees, and it is what the OWASP AST10 project's own
 * MAESTRO mapping agrees with. This checks the registry and every incident
 * record against it.
 */
function checkMaestroLayers() {
  const mdPath = path.join(ROOT, 'llm-top10', 'LLM_MAESTRO.md');
  const regPath = path.join(ROOT, 'data', 'frameworks', 'maestro.json');
  if (!fs.existsSync(mdPath) || !fs.existsSync(regPath)) return true;

  // The architecture table: | <name> | L<n> | <description> | <threat theme> |
  const canon = {};
  const canonDesc = {};
  for (const line of fs.readFileSync(mdPath, 'utf8').split('\n')) {
    const m = line.match(/^\|\s*([^|]+?)\s*\|\s*(L[1-7])\s*\|\s*([^|]+?)\s*\|/);
    if (m) {
      canon[m[2]] = m[1].trim();
      canonDesc[m[2]] = m[3].trim();
    }
  }
  if (Object.keys(canon).length !== 7) {
    warn('MAESTRO layers', `Could not read all seven layers from LLM_MAESTRO.md (found ${Object.keys(canon).length})`);
    return true;
  }

  let bad = 0;
  for (const c of JSON.parse(fs.readFileSync(regPath, 'utf8')).controls || []) {
    if (canon[c.control_id] && c.title !== canon[c.control_id]) {
      fail('MAESTRO layers',
        `maestro.json ${c.control_id} is "${c.title}", but LLM_MAESTRO.md calls it "${canon[c.control_id]}"`);
      bad++;
    }
    // #32 fixed the titles but left the superseded model's descriptions, so
    // L4–L7 each had the right name and another layer's definition. A title
    // check alone cannot see that.
    if (c.kind === 'layer' && canonDesc[c.control_id] && c.description !== canonDesc[c.control_id]) {
      fail('MAESTRO layers',
        `maestro.json ${c.control_id} description "${c.description}" does not match LLM_MAESTRO.md: "${canonDesc[c.control_id]}"`);
      bad++;
    }
  }

  const incPath = path.join(ROOT, 'data', 'incidents.json');
  if (fs.existsSync(incPath)) {
    const doc = JSON.parse(fs.readFileSync(incPath, 'utf8'));
    const offenders = new Map();
    for (const inc of doc.incidents || []) {
      for (const l of inc.maestro_layers || []) {
        if (l.label && canon[l.layer] && l.label !== canon[l.layer]) {
          offenders.set(`${l.layer} "${l.label}"`, (offenders.get(`${l.layer} "${l.label}"`) || 0) + 1);
        }
      }
    }
    for (const [k, n] of offenders) {
      fail('MAESTRO layers', `incidents.json labels ${k} on ${n} record(s) — not the canonical name`);
      bad++;
    }
  }

  if (!bad) pass('MAESTRO layers', 'Registry titles, layer descriptions and incident labels match the canonical architecture table');
  return bad === 0;
}

/**
 * 21. Every mapping row's `control_id` must be an identifier, not prose.
 *
 * `parseControlTable()` used to fall through to "column 0 is the id" whenever
 * a row did not look positional, which put the requirement text in
 * `control_id` on 612 rows — a reader could not follow an id back to the
 * framework, and the control-level join resolved by luck (issue #35). The
 * per-framework grammar in scripts/control-ids.js fixed that; this keeps it
 * fixed for the ten frameworks whose identifier shape is known.
 */
function checkControlIdShapes() {
  const { isValidControlId, isValidRegistryId, ID_SHAPES } = require('./control-ids.js');
  const dir = path.join(ROOT, 'data', 'entries');
  const fwDir = path.join(ROOT, 'data', 'frameworks');
  if (!fs.existsSync(dir)) return true;

  // The registries were seeded from the mapping rows, so they carried the same
  // swapped ids and are checked the same way. A registry may also hold the
  // parent controls that its mapping rows never cite (CIS-16 beside 16.1).
  let regChecked = 0;
  if (fs.existsSync(fwDir)) {
    for (const f of fs.readdirSync(fwDir).filter((n) => n.endsWith('.json'))) {
      const reg = JSON.parse(fs.readFileSync(path.join(fwDir, f), 'utf8'));
      if (!ID_SHAPES[reg.name]) continue;
      for (const c of reg.controls || []) {
        regChecked++;
        if (!isValidRegistryId(reg.name, c.control_id)) {
          fail('Control ids', `${reg.name} registry: "${String(c.control_id).slice(0, 60)}" is not an identifier — see issue #35`);
        }
      }
    }
  }

  const offenders = new Map();
  let checked = 0;

  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.json'))) {
    const entry = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    for (const m of entry.mappings || []) {
      if (!ID_SHAPES[m.framework]) continue;
      checked++;
      if (!isValidControlId(m.framework, m.control_id)) {
        const key = `${m.framework}: "${String(m.control_id).slice(0, 60)}"`;
        offenders.set(key, (offenders.get(key) || 0) + 1);
      }
    }
  }

  for (const [what, n] of offenders) {
    fail('Control ids', `${what} is not a ${what.split(':')[0]} identifier (${n} row(s)) — see issue #35`);
  }
  if (!offenders.size) {
    pass('Control ids', `All ${checked} mapping rows and ${regChecked} registry items in the ${Object.keys(ID_SHAPES).length} frameworks with a known id grammar carry a well-formed identifier`);
  }
  return offenders.size === 0;
}

/**
 * 20. MITRE ATLAS mapping rows must agree with the ATLAS registry.
 *
 * The registry is transcribed from the published ATLAS data release, so it is
 * the side that is known to be right. The mapping rows were authored by hand,
 * and issue #93 found that most of them pair an id with the name ATLAS gives
 * to a *different* technique — `AML.T0035` labelled "Exfiltrate via ML
 * Inference API" when ATLAS calls that id "AI Artifact Collection".
 *
 * The comparison itself lives in scripts/atlas-rows.js (case, whitespace and
 * typographic quotes are normalised; nothing else is). Which technique a row
 * meant is a mapping judgment (C4), so the severity follows what is already
 * known to be awaiting a ruling:
 *
 *   - a row marked DRAFT (the #108 marker) is a warning — it is on the SME
 *     list already;
 *   - a non-DRAFT row whose id the registry marks `source_status` (the
 *     current ATLAS release no longer defines it) is a warning — upstream
 *     retiring an id is a state of the world, not a defect in the commit that
 *     surfaced it, and closing it means re-mapping;
 *   - a non-DRAFT row with an id missing from the registry, or with a name
 *     that is not the registry name for its id, is an error. There were none
 *     when this became an error (#99), so a new one is a regression.
 */
function checkAtlasMappings() {
  const regPath = path.join(ROOT, 'data', 'frameworks', 'mitre-atlas.json');
  const dir = path.join(ROOT, 'data', 'entries');
  if (!fs.existsSync(regPath) || !fs.existsSync(dir)) return true;

  const { checkAtlasRows } = require('./atlas-rows.js');
  const registry = JSON.parse(fs.readFileSync(regPath, 'utf8'));
  const entries = fs.readdirSync(dir).filter((n) => n.endsWith('.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
  const { rows, violations } = checkAtlasRows(registry, entries);
  const release = `ATLAS ${registry.version}`;

  let hard = 0;
  for (const v of violations.filter((x) => !x.draft && x.kind !== 'not-in-release')) {
    hard++;
    fail('MITRE ATLAS', v.kind === 'unknown-id'
      ? `${v.entry}: ${v.control_id} ("${v.control_name}") is not in data/frameworks/mitre-atlas.json — ` +
        'transcribe it from the ATLAS release, or mark the row DRAFT for SME review (#93)'
      : `${v.entry}: ${v.control_id} is "${v.control_name}" here, "${v.registry_title}" in ${release} — ` +
        'use the registry name, or mark the row DRAFT for SME review (#93)');
  }

  // Group a list of violations as "AML.T0057 (LLM02 ×2), AML.T0056 (LLM08)".
  const byId = (list) => {
    const m = new Map();
    for (const v of list) m.set(v.control_id, [...(m.get(v.control_id) || []), v.entry]);
    return [...m.entries()].map(([id, es]) => {
      const n = new Map();
      for (const e of es) n.set(e, (n.get(e) || 0) + 1);
      return `${id} (${[...n.entries()].map(([e, k]) => (k > 1 ? `${e} ×${k}` : e)).join(', ')})`;
    }).join(', ');
  };

  const retired = violations.filter((x) => !x.draft && x.kind === 'not-in-release');
  if (retired.length) {
    warn('MITRE ATLAS', `${retired.length} of ${rows} non-DRAFT mapping rows cite an id that ${release} no longer defines: ` +
      `${byId(retired)} — the registry records each id's source_status; retargeting is SME work (C4), see issue #93`);
  }

  const drafts = violations.filter((x) => x.draft);
  if (drafts.length) {
    const kinds = ['name-mismatch', 'not-in-release', 'unknown-id']
      .map((k) => [k, drafts.filter((x) => x.kind === k).length]).filter(([, n]) => n)
      .map(([k, n]) => `${n} ${k}`).join(', ');
    warn('MITRE ATLAS', `${drafts.length} of ${rows} mapping rows marked DRAFT still disagree with the registry (${kinds}): ` +
      `${byId(drafts)} — awaiting SME ruling, see issue #93`);
  }

  if (!violations.length) pass('MITRE ATLAS', `All ${rows} ATLAS mapping rows agree with the ${release} registry`);
  else if (!hard) pass('MITRE ATLAS', `No non-DRAFT ATLAS row cites an unknown id or a name other than the registry's (${rows} rows)`);
  return hard === 0;
}

/**
 * 22. Incident ids must be unique.
 *
 * Two contributors adding a record at the same time both read the end of
 * data/incidents.json and both pick the same number. That is how INC-132 was
 * allocated twice (#117 and #109), and the second one only found out when the
 * merge conflicted. A duplicate id also silently breaks anything that resolves
 * an incident by id — the webapp deep link, the evidence join, the reports.
 *
 * scripts/next-incident-id.mjs prints a free id, and --check-prs also accounts
 * for ids claimed by open pull requests.
 */
function checkIncidentIds() {
  const incPath = path.join(ROOT, 'data', 'incidents.json');
  if (!fs.existsSync(incPath)) return true;
  const doc = JSON.parse(fs.readFileSync(incPath, 'utf8'));
  const incidents = doc.incidents || [];

  const seen = new Map();
  const duplicates = new Map();
  for (const inc of incidents) {
    const id = String(inc.id);
    if (seen.has(id)) duplicates.set(id, (duplicates.get(id) || 1) + 1);
    else seen.set(id, inc.title || '');
  }

  for (const [id, n] of duplicates) {
    fail('Incident ids', `${id} is used by ${n} records — allocate a free id with scripts/next-incident-id.mjs`);
  }

  // A gap is not an error (a record may be withdrawn), but a silent gap plus a
  // duplicate is how a renumbering goes wrong, so the count is reported.
  const numbers = incidents.map((i) => Number(String(i.id).slice(4))).filter(Number.isFinite).sort((a, b) => a - b);
  const gaps = [];
  for (let i = 1; i < numbers.length; i++) {
    for (let n = numbers[i - 1] + 1; n < numbers[i]; n++) gaps.push(n);
  }

  if (!duplicates.size) {
    pass('Incident ids', `${incidents.length} incident ids are unique (highest INC-${String(numbers[numbers.length - 1] || 0).padStart(3, '0')}${gaps.length ? `, ${gaps.length} unused number(s)` : ''})`);
  }
  return duplicates.size === 0;
}

/**
 * Evidence guard (T-STRAT03).
 *
 * `control_failures[]` feed `evidence_count` on mapping rows, so a bad record
 * does not stay in incidents.json — it becomes a number beside a mapping. Each
 * record must point at a real registry control, carry a basis long enough to be
 * a quotation, and, once confirmed, a source a reader can open.
 *
 * A failure that no mapping absorbs is only a warning: it may mean a mapping is
 * missing, and deciding that is expert work (C4), not a validator's.
 */
function checkEvidence() {
  const incPath = path.join(ROOT, 'data', 'incidents.json');
  const fwDir = path.join(ROOT, 'data', 'frameworks');
  if (!fs.existsSync(incPath) || !fs.existsSync(fwDir)) return true;

  const { deriveEvidence, isConfirmed, readEntries, readIncidents } = require('./evidence');
  const registries = new Map();
  for (const f of fs.readdirSync(fwDir).filter((f) => f.endsWith('.json'))) {
    const r = JSON.parse(fs.readFileSync(path.join(fwDir, f), 'utf8'));
    registries.set(r.name, new Set((r.controls || []).map((c) => c.control_id)));
  }

  const incidents = readIncidents(ROOT);
  let bad = 0;
  let total = 0;
  for (const inc of incidents) {
    (inc.control_failures || []).forEach((cf, i) => {
      total++;
      const at = `${inc.id} control_failures[${i}]`;
      const ids = registries.get(cf.framework);
      if (!ids) {
        fail('Evidence', `${at}: framework "${cf.framework}" is not a registry name in data/frameworks/`);
        bad++;
      } else if (!ids.has(cf.control_id)) {
        fail('Evidence', `${at}: "${cf.control_id}" is not a control in the ${cf.framework} registry`);
        bad++;
      }
      if (typeof cf.basis !== 'string' || cf.basis.trim().length < 20) {
        fail('Evidence', `${at}: no quotable basis — a failure without a source quote is not evidence`);
        bad++;
      }
      if (!cf.source_url) {
        if (isConfirmed(cf)) {
          fail('Evidence', `${at}: confirmed, but no source_url — a reader cannot check the quote`);
          bad++;
        } else {
          warn('Evidence', `${at}: drafted without a source_url — add one before confirmation`);
        }
      }
    });
  }

  const { orphans, summary } = deriveEvidence(readEntries(ROOT), incidents);
  for (const o of orphans) {
    warn('Evidence', `${o.incident}: ${o.framework} ${o.control_id} failed, but none of ${o.entries.join(', ')} maps it — missing mapping? (human call, C4)`);
  }

  if (!bad) {
    pass('Evidence', `${total} control failure(s) resolve to registry controls with a basis — ${summary.confirmed} confirmed, ${summary.drafted} drafted`);
  }
  return bad === 0;
}

/**
 * Evidence guard (T-STRAT03).
 *
 * `control_failures[]` feed `evidence_count` on mapping rows, so a bad record
 * does not stay in incidents.json — it becomes a number beside a mapping. Each
 * record must point at a real registry control, carry a basis long enough to be
 * a quotation, and, once confirmed, a source a reader can open.
 *
 * A failure that no mapping absorbs is only a warning: it may mean a mapping is
 * missing, and deciding that is expert work (C4), not a validator's.
 */
function checkEvidence() {
  const incPath = path.join(ROOT, 'data', 'incidents.json');
  const fwDir = path.join(ROOT, 'data', 'frameworks');
  if (!fs.existsSync(incPath) || !fs.existsSync(fwDir)) return true;

  const { deriveEvidence, isConfirmed, readEntries, readIncidents } = require('./evidence');
  const registries = new Map();
  for (const f of fs.readdirSync(fwDir).filter((f) => f.endsWith('.json'))) {
    const r = JSON.parse(fs.readFileSync(path.join(fwDir, f), 'utf8'));
    registries.set(r.name, new Set((r.controls || []).map((c) => c.control_id)));
  }

  const incidents = readIncidents(ROOT);
  let bad = 0;
  let total = 0;
  for (const inc of incidents) {
    (inc.control_failures || []).forEach((cf, i) => {
      total++;
      const at = `${inc.id} control_failures[${i}]`;
      const ids = registries.get(cf.framework);
      if (!ids) {
        fail('Evidence', `${at}: framework "${cf.framework}" is not a registry name in data/frameworks/`);
        bad++;
      } else if (!ids.has(cf.control_id)) {
        fail('Evidence', `${at}: "${cf.control_id}" is not a control in the ${cf.framework} registry`);
        bad++;
      }
      if (typeof cf.basis !== 'string' || cf.basis.trim().length < 20) {
        fail('Evidence', `${at}: no quotable basis — a failure without a source quote is not evidence`);
        bad++;
      }
      if (!cf.source_url) {
        if (isConfirmed(cf)) {
          fail('Evidence', `${at}: confirmed, but no source_url — a reader cannot check the quote`);
          bad++;
        } else {
          warn('Evidence', `${at}: drafted without a source_url — add one before confirmation`);
        }
      }
    });
  }

  const { orphans, summary } = deriveEvidence(readEntries(ROOT), incidents);
  for (const o of orphans) {
    warn('Evidence', `${o.incident}: ${o.framework} ${o.control_id} failed, but none of ${o.entries.join(', ')} maps it — missing mapping? (human call, C4)`);
  }

  if (!bad) {
    pass('Evidence', `${total} control failure(s) resolve to registry controls with a basis — ${summary.confirmed} confirmed, ${summary.drafted} drafted`);
  }
  return bad === 0;
}

/**
 * Verification methods and links (issue #191).
 *
 * data/verification-methods.json and data/verification-links/<framework-id>.json
 * are hand-edited source files. The rules live in scripts/verification.js so the
 * tests can drive them with fixtures; this only reports what it finds.
 */
function checkVerificationData() {
  const { checkVerification } = require('./verification');
  const r = checkVerification(ROOT);
  for (const e of r.errors) fail(e.file, e.msg);
  for (const w of r.warnings) warn(w.file, w.msg);
  if (!r.errors.length) pass('Verification', r.summary);
  return r.errors.length === 0;
}

// ─── DSGAI 2026 v1.0 official title guard (issue #446) ───────────────────────
// Guards against shortened or reworded DSGAI entry names drifting from the
// published OWASP GenAI Data Security Risks and Mitigations 2026 v1.0 titles.
const CANONICAL_DSGAI_TITLES = {
  DSGAI01: 'Sensitive Data Leakage',
  DSGAI02: 'Agent Identity & Credential Exposure',
  DSGAI03: 'Shadow AI & Unsanctioned Data Flows',
  DSGAI04: 'Data, Model & Artifact Poisoning',
  DSGAI05: 'Data Integrity & Validation Failures',
  DSGAI06: 'Tool, Plugin & Agent Data Exchange Risks',
  DSGAI07: 'Data Governance, Lifecycle & Classification for AI Systems',
  DSGAI08: 'Non-Compliance & Regulatory Violations',
  DSGAI09: 'Multimodal Capture & Cross-Channel Data Leakage',
  DSGAI10: 'Synthetic Data, Anonymization & Transformation Pitfalls',
  DSGAI11: 'Cross-Context & Multi-User Conversation Bleed',
  DSGAI12: 'Unsafe Natural-Language Data Gateways (LLM-to-SQL/Graph)',
  DSGAI13: 'Vector Store Platform Data Security',
  DSGAI14: 'Excessive Telemetry & Monitoring Leakage',
  DSGAI15: 'Over-Broad Context Windows & Prompt Over-Sharing',
  DSGAI16: 'Endpoint & Browser Assistant Overreach',
  DSGAI17: 'Data Availability & Resilience Failures in AI Pipelines',
  DSGAI18: 'Inference & Data Reconstruction',
  DSGAI19: 'Human-in-the-Loop & Labeler Overexposure',
  DSGAI20: 'Model Exfiltration & IP Replication',
  DSGAI21: 'Disinformation & Integrity Attacks via Data Poisoning',
};

function checkDsgaOfficialTitles() {
  const entriesDir = path.join(ROOT, 'data', 'entries');
  let bad = 0;
  for (const [id, expected] of Object.entries(CANONICAL_DSGAI_TITLES)) {
    const fp = path.join(entriesDir, `${id}.json`);
    if (!fs.existsSync(fp)) {
      fail('DSGAI titles', `Missing generated entry file data/entries/${id}.json`);
      bad++;
      continue;
    }
    const entry = JSON.parse(fs.readFileSync(fp, 'utf8'));
    if (entry.name !== expected) {
      fail('DSGAI titles', `${id}: expected "${expected}", got "${entry.name}"`);
      bad++;
    }
  }
  if (!bad) pass('DSGAI titles', 'All 21 DSGAI entry names match the official 2026 v1.0 titles');
  return bad === 0;
}

function run() {
  const args       = process.argv.slice(2);
  const quickMode  = args.includes('--quick');
  const fileArg    = args.indexOf('--file');
  const targetFile = fileArg !== -1 ? args[fileArg + 1] : null;

  console.log('OWASP GenAI Crosswalk — Content Validator');
  console.log('='.repeat(50));
  if (quickMode)  console.log('Mode: quick (cross-ref bidirectionality skipped)');
  if (targetFile) console.log(`Mode: single file (${targetFile})`);
  console.log('');

  // Structural checks
  checkSharedResources();
  checkCrossRefFile();
  checkReadmeCounts();

  // Per-file checks
  const allFiles = collectMappingFiles(targetFile);
  console.log(`Checking ${allFiles.length} mapping file(s)...\n`);

  for (const fp of allFiles) {
    const folder   = path.basename(path.dirname(fp));
    const filename = path.basename(fp);
    const content  = fs.readFileSync(fp, 'utf8');

    checkNaming(folder, filename);
    checkSections(fp, content);
    checkInternalLinks(fp, content);
    checkChangelog(fp, content);
    checkHeader(fp, content);
    checkCrossRefFormat(fp, content);
  }

  // Bidirectional cross-reference check (expensive — skip in quick mode)
  if (!quickMode && !targetFile) {
    console.log('Checking bidirectional cross-references...\n');
    checkBidirectional(allFiles);
  }

  // Schema v2 guard — operates on generated entries, so full runs only
  if (!targetFile) {
    console.log('Checking schema v2...\n');
    checkSchemaV2();
    checkDensity();
    checkCrossRefFrameworks();
    checkFrameworkVersions();
    checkMaestroLayers();
    checkAtlasMappings();
    checkControlIdShapes();
    checkIncidentIds();
    checkEvidence();
    checkVerificationData();
    checkDsgaOfficialTitles();
  }

  // Encoding guard — mapping files plus the shared/root markdown they link to
  if (!targetFile) {
    console.log('Checking encoding...\n');
    const encodingFiles = [...allFiles];
    for (const rel of ['CROSSREF.md', 'README.md', 'CONTRIBUTING.md']) {
      const fp = path.join(ROOT, rel);
      if (fs.existsSync(fp)) encodingFiles.push(fp);
    }
    for (const f of fs.readdirSync(path.join(ROOT, 'shared')).filter((f) => f.endsWith('.md'))) {
      encodingFiles.push(path.join(ROOT, 'shared', f));
    }
    checkEncoding(encodingFiles);

    // The registries and the entry files ship in the npm package, in
    // docs/*.js and in the OSCAL/STIX exports, but this guard only ever read
    // Markdown — so 328 replacement characters sat in data/frameworks
    // unnoticed (issue #112). JSON is checked for U+FFFD only: the arrow
    // heuristic is tuned for prose and diagrams.
    const dataFiles = [];
    for (const sub of ['frameworks', 'entries', '.']) {
      const dir = path.join(ROOT, 'data', sub);
      if (!fs.existsSync(dir)) continue;
      for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.json'))) {
        dataFiles.push(path.join(dir, f));
      }
    }
    checkEncoding(dataFiles, { arrows: false, label: `${dataFiles.length} data files` });
  }

  // Attribution guard (C1) — repo-wide, so only in a full run
  if (!targetFile) {
    console.log('Checking attribution (C1)...\n');
    checkAttribution();
  }

  // ─── Report ───────────────────────────────────────────────────────────────

  console.log('\n' + '='.repeat(50));
  console.log('RESULTS');
  console.log('='.repeat(50) + '\n');

  // Group by level
  const byLevel = { ERROR: [], WARN: [], OK: [] };
  for (const r of results) byLevel[r.level].push(r);

  if (byLevel.ERROR.length > 0) {
    console.log(`ERRORS (${byLevel.ERROR.length}):`);
    for (const r of byLevel.ERROR) {
      console.log(`  ✗ [${r.file}] ${r.msg}`);
    }
    console.log('');
  }

  if (byLevel.WARN.length > 0) {
    console.log(`WARNINGS (${byLevel.WARN.length}):`);
    for (const r of byLevel.WARN) {
      console.log(`  ⚠ [${r.file}] ${r.msg}`);
    }
    console.log('');
  }

  console.log(`Summary: ${byLevel.ERROR.length} error(s), ${byLevel.WARN.length} warning(s), ${byLevel.OK.length} passed`);

  if (errors > 0) {
    console.log('\n✗ Validation FAILED');
    process.exit(1);
  } else {
    console.log('\n✓ Validation PASSED');
    process.exit(0);
  }
}

run();
