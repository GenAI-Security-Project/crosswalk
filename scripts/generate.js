#!/usr/bin/env node
/**
 * generate.js — Parse mapping Markdown files → emit data/entries/<ID>.json
 *
 * Usage:
 *   node scripts/generate.js            # generate all 51 entries
 *   node scripts/generate.js --dry-run  # parse + validate, no writes
 *   node scripts/generate.js --id LLM01 # generate a single entry
 *
 * Output: data/entries/LLM01.json … AST10.json (51 files)
 *
 * A full run also refreshes the generated "Referenced by" blocks in the
 * mapping Markdown files (scripts/backrefs.js) and the AIBOM index,
 * data/exports/aibom-index.json (scripts/export-aibom-index.js).
 */

'use strict';

const fs   = require('fs');
const path = require('path');
const { indexFailures, evidenceForMapping } = require('./evidence');
const { resolveControlId } = require('./control-ids.js');
const backrefs = require('./backrefs');
const aibomIndex = require('./export-aibom-index');

const ROOT        = path.resolve(__dirname, '..');
const ENTRIES_DIR = path.join(ROOT, 'data', 'entries');

/**
 * Registry titles, keyed by framework then control id.
 *
 * Some mapping tables carry the identifier and the requirement but no control
 * name — "CC3.2 | prose | evidence". The framework registry already holds the
 * official title for that id, so the row takes it from there rather than
 * repeating the id as its own name.
 */
let REGISTRY_TITLES = null;
function registryTitle(framework, controlId) {
  if (!REGISTRY_TITLES) {
    REGISTRY_TITLES = new Map();
    const dir = path.join(ROOT, 'data', 'frameworks');
    if (fs.existsSync(dir)) {
      for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.json'))) {
        const reg = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
        const byId = new Map();
        for (const c of reg.controls || []) if (c.control_id && c.title) byId.set(c.control_id, c.title);
        REGISTRY_TITLES.set(reg.name, byId);
      }
    }
  }
  return REGISTRY_TITLES.get(framework)?.get(controlId) ?? null;
}

const DRY_RUN    = process.argv.includes('--dry-run');
const SINGLE_ID  = (() => { const i = process.argv.indexOf('--id'); return i !== -1 ? process.argv[i + 1] : null; })();

// ─── Vulnerability catalog ────────────────────────────────────────────────────

const VULNERABILITIES = {
  // LLM Top 10 2026
  LLM01: { name: 'Prompt Injection',                         source_list: 'LLM-Top10-2026',    severity: 'Critical' },
  LLM02: { name: 'Sensitive Information Disclosure',         source_list: 'LLM-Top10-2026',    severity: 'High'     },
  LLM03: { name: 'Excessive Agency',                         source_list: 'LLM-Top10-2026',    severity: 'Critical' },
  LLM04: { name: 'Supply Chain',                             source_list: 'LLM-Top10-2026',    severity: 'High'     },
  LLM05: { name: 'Data and Model Poisoning',                 source_list: 'LLM-Top10-2026',    severity: 'Critical' },
  LLM06: { name: 'Unbounded Consumption',                    source_list: 'LLM-Top10-2026',    severity: 'High'     },
  LLM07: { name: 'Misinformation',                           source_list: 'LLM-Top10-2026',    severity: 'High'     },
  LLM08: { name: 'Hidden Context Exposure',                  source_list: 'LLM-Top10-2026',    severity: 'High'     },
  LLM09: { name: 'Vector and Embedding Weaknesses',          source_list: 'LLM-Top10-2026',    severity: 'Medium'   },
  LLM10: { name: 'Improper Output Handling',                 source_list: 'LLM-Top10-2026',    severity: 'High'     },

  // Agentic Skills Top 10 2026 — a sibling OWASP project (lead: Ken Huang et al.),
  // credited to its own project exactly as the LLM and Agentic Top 10 are.
  // Names and severities transcribed from owasp.org/www-project-agentic-skills-top-10/.
  AST01: { name: 'Malicious Skills',                       source_list: 'AST-Top10-2026', severity: 'Critical' },
  AST02: { name: 'Supply Chain Compromise',                source_list: 'AST-Top10-2026', severity: 'Critical' },
  AST03: { name: 'Over-Privileged Skills',                 source_list: 'AST-Top10-2026', severity: 'High' },
  AST04: { name: 'Insecure Metadata',                      source_list: 'AST-Top10-2026', severity: 'High' },
  AST05: { name: 'Untrusted External Instructions',        source_list: 'AST-Top10-2026', severity: 'High' },
  AST06: { name: 'Weak Isolation',                         source_list: 'AST-Top10-2026', severity: 'High' },
  AST07: { name: 'Update Drift',                           source_list: 'AST-Top10-2026', severity: 'Medium' },
  AST08: { name: 'Poor Scanning',                          source_list: 'AST-Top10-2026', severity: 'Medium' },
  AST09: { name: 'No Governance',                          source_list: 'AST-Top10-2026', severity: 'Medium' },
  AST10: { name: 'Cross-Platform Reuse',                   source_list: 'AST-Top10-2026', severity: 'Medium' },

  // Agentic Top 10 2026
  ASI01: { name: 'Agent Goal Hijack',                        source_list: 'Agentic-Top10-2026', severity: 'Critical' },
  ASI02: { name: 'Tool Misuse and Exploitation',             source_list: 'Agentic-Top10-2026', severity: 'Critical' },
  ASI03: { name: 'Identity and Privilege Abuse',             source_list: 'Agentic-Top10-2026', severity: 'Critical' },
  ASI04: { name: 'Agentic Supply Chain',                     source_list: 'Agentic-Top10-2026', severity: 'High'     },
  ASI05: { name: 'Unexpected Code Execution',                source_list: 'Agentic-Top10-2026', severity: 'Critical' },
  ASI06: { name: 'Memory and Context Poisoning',             source_list: 'Agentic-Top10-2026', severity: 'High'     },
  ASI07: { name: 'Insecure Inter-Agent Communications',      source_list: 'Agentic-Top10-2026', severity: 'High'     },
  ASI08: { name: 'Cascading Agent Failures',                 source_list: 'Agentic-Top10-2026', severity: 'Critical' },
  ASI09: { name: 'Human-Agent Trust Exploitation',           source_list: 'Agentic-Top10-2026', severity: 'High'     },
  ASI10: { name: 'Rogue Agents',                             source_list: 'Agentic-Top10-2026', severity: 'Critical' },

  // DSGAI 2026 — official 2026 v1.0 titles verbatim (issue #446)
  DSGAI01: { name: 'Sensitive Data Leakage',                                             source_list: 'DSGAI-2026', severity: 'Critical' },
  DSGAI02: { name: 'Agent Identity & Credential Exposure',                               source_list: 'DSGAI-2026', severity: 'Critical' },
  DSGAI03: { name: 'Shadow AI & Unsanctioned Data Flows',                                source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI04: { name: 'Data, Model & Artifact Poisoning',                                   source_list: 'DSGAI-2026', severity: 'Critical' },
  DSGAI05: { name: 'Data Integrity & Validation Failures',                               source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI06: { name: 'Tool, Plugin & Agent Data Exchange Risks',                           source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI07: { name: 'Data Governance, Lifecycle & Classification for AI Systems',         source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI08: { name: 'Non-Compliance & Regulatory Violations',                             source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI09: { name: 'Multimodal Capture & Cross-Channel Data Leakage',                    source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI10: { name: 'Synthetic Data, Anonymization & Transformation Pitfalls',            source_list: 'DSGAI-2026', severity: 'Medium'   },
  DSGAI11: { name: 'Cross-Context & Multi-User Conversation Bleed',                      source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI12: { name: 'Unsafe Natural-Language Data Gateways (LLM-to-SQL/Graph)',           source_list: 'DSGAI-2026', severity: 'Critical' },
  DSGAI13: { name: 'Vector Store Platform Data Security',                                source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI14: { name: 'Excessive Telemetry & Monitoring Leakage',                           source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI15: { name: 'Over-Broad Context Windows & Prompt Over-Sharing',                   source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI16: { name: 'Endpoint & Browser Assistant Overreach',                             source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI17: { name: 'Data Availability & Resilience Failures in AI Pipelines',            source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI18: { name: 'Inference & Data Reconstruction',                                    source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI19: { name: 'Human-in-the-Loop & Labeler Overexposure',                           source_list: 'DSGAI-2026', severity: 'Medium'   },
  DSGAI20: { name: 'Model Exfiltration & IP Replication',                                source_list: 'DSGAI-2026', severity: 'High'     },
  DSGAI21: { name: 'Disinformation & Integrity Attacks via Data Poisoning',              source_list: 'DSGAI-2026', severity: 'High'     },
};

// AIVSS scores for agentic entries (from Agentic_AIVSS.md)
// aivss_score = autonomous (worst-case) score
const AIVSS_SCORES = {
  ASI01: 9.8, ASI02: 9.6, ASI03: 9.3, ASI04: 8.4, ASI05: 9.9,
  ASI06: 8.7, ASI07: 8.2, ASI08: 9.1, ASI09: 7.3, ASI10: 9.7,
};

const LLM_IDS    = Object.keys(VULNERABILITIES).filter(k => k.startsWith('LLM'));
const ASI_IDS    = Object.keys(VULNERABILITIES).filter(k => k.startsWith('ASI'));
const DSGAI_IDS  = Object.keys(VULNERABILITIES).filter(k => k.startsWith('DSGAI'));
const AST_IDS    = Object.keys(VULNERABILITIES).filter(k => k.startsWith('AST'));

// ─── Framework file catalog ───────────────────────────────────────────────────
// Agentic_AIVSS is a scoring file, not a standard mapping — handled separately.

const FRAMEWORK_FILES = [
  // LLM Top 10
  { rel: 'llm-top10/LLM_MITREATLAS.md',  framework: 'MITRE ATLAS',              ids: LLM_IDS },
  { rel: 'llm-top10/LLM_NISTAIRMF.md',   framework: 'NIST AI RMF 1.0',          ids: LLM_IDS },
  { rel: 'llm-top10/LLM_EUAIAct.md',     framework: 'EU AI Act',                ids: LLM_IDS },
  { rel: 'llm-top10/LLM_ISO27001.md',    framework: 'ISO/IEC 27001:2022',        ids: LLM_IDS },
  { rel: 'llm-top10/LLM_ISO42001.md',    framework: 'ISO/IEC 42001:2023',        ids: LLM_IDS },
  { rel: 'llm-top10/LLM_CISControls.md', framework: 'CIS Controls v8.1',        ids: LLM_IDS },
  { rel: 'llm-top10/LLM_ASVS.md',        framework: 'OWASP ASVS 5.0.0',         ids: LLM_IDS },
  { rel: 'llm-top10/LLM_ISA62443.md',    framework: 'ISA/IEC 62443',             ids: LLM_IDS },
  { rel: 'llm-top10/LLM_NISTSP80082.md', framework: 'NIST SP 800-82 Rev 3',     ids: LLM_IDS },
  { rel: 'llm-top10/LLM_NISTCSF2.md',    framework: 'NIST CSF 2.0',             ids: LLM_IDS },
  { rel: 'llm-top10/LLM_SOC2.md',        framework: 'SOC 2',                    ids: LLM_IDS },
  { rel: 'llm-top10/LLM_PCIDSS.md',      framework: 'PCI DSS v4.0',             ids: LLM_IDS },
  { rel: 'llm-top10/LLM_ENISA.md',       framework: 'ENISA Multilayer Framework', ids: LLM_IDS },
  { rel: 'llm-top10/LLM_SAMM.md',        framework: 'OWASP SAMM v2.0',          ids: LLM_IDS },
  { rel: 'llm-top10/LLM_STRIDE.md',      framework: 'STRIDE',                   ids: LLM_IDS },
  { rel: 'llm-top10/LLM_CWE_CVE.md',     framework: 'CWE/CVE',                  ids: LLM_IDS },
  { rel: 'llm-top10/LLM_AITG.md',        framework: 'OWASP AI Testing Guide',   ids: LLM_IDS },
  { rel: 'llm-top10/LLM_MAESTRO.md',     framework: 'MAESTRO',                  ids: LLM_IDS },
  { rel: 'llm-top10/LLM_AIUC1.md',       framework: 'AIUC-1',                   ids: LLM_IDS },
  { rel: 'llm-top10/LLM_COSAI.md', framework: 'CoSAI', ids: LLM_IDS },
  { rel: 'llm-top10/LLM_GPAICOP.md', framework: 'EU AI Act Code of Practice', ids: LLM_IDS },
  { rel: 'llm-top10/LLM_AISVS.md', framework: 'OWASP AISVS 1.01', ids: LLM_IDS },
  { rel: 'agentic-top10/Agentic_COSAI.md', framework: 'CoSAI', ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_GPAICOP.md', framework: 'EU AI Act Code of Practice', ids: ASI_IDS },
  { rel: 'dsgai-2026/DSGAI_COSAI.md', framework: 'CoSAI', ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_GPAICOP.md', framework: 'EU AI Act Code of Practice', ids: DSGAI_IDS },
  { rel: 'llm-top10/LLM_NHI.md',         framework: 'OWASP NHI Top 10',         ids: LLM_IDS },
  { rel: 'llm-top10/LLM_SP800218A.md',  framework: 'NIST SP 800-218A',         ids: LLM_IDS },
  { rel: 'llm-top10/LLM_FedRAMP.md',   framework: 'FedRAMP',                 ids: LLM_IDS },
  { rel: 'llm-top10/LLM_DORA.md',      framework: 'DORA',                    ids: LLM_IDS },

  // Agentic Top 10
  { rel: 'agentic-top10/Agentic_MITREATLAS.md',   framework: 'MITRE ATLAS',              ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_NISTAIRMF.md',    framework: 'NIST AI RMF 1.0',          ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_EUAIAct.md',      framework: 'EU AI Act',                ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_ISO27001.md',      framework: 'ISO/IEC 27001:2022',       ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_ISO42001.md',      framework: 'ISO/IEC 42001:2023',       ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_CISControls.md',   framework: 'CIS Controls v8.1',        ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_ASVS.md',          framework: 'OWASP ASVS 5.0.0',        ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_ISA62443.md',      framework: 'ISA/IEC 62443',            ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_NISTSP80082.md',   framework: 'NIST SP 800-82 Rev 3',    ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_NISTCSF2.md',      framework: 'NIST CSF 2.0',            ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_SOC2.md',           framework: 'SOC 2',                   ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_PCIDSS.md',         framework: 'PCI DSS v4.0',            ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_ENISA.md',          framework: 'ENISA Multilayer Framework', ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_SAMM.md',           framework: 'OWASP SAMM v2.0',         ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_CWE_CVE.md',        framework: 'CWE/CVE',                 ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_AITG.md',           framework: 'OWASP AI Testing Guide',  ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_MAESTRO.md',        framework: 'MAESTRO',                 ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_AIUC1.md',           framework: 'AIUC-1',                  ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_OWASP_NHI.md',      framework: 'OWASP NHI Top 10',        ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_SP800218A.md',     framework: 'NIST SP 800-218A',        ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_FedRAMP.md',      framework: 'FedRAMP',                ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_DORA.md',         framework: 'DORA',                   ids: ASI_IDS },
  { rel: 'agentic-top10/Agentic_AISVS.md',        framework: 'OWASP AISVS 1.01',        ids: ASI_IDS },

  // DSGAI 2026
  { rel: 'dsgai-2026/DSGAI_MITREATLAS.md',  framework: 'MITRE ATLAS',              ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_NISTAIRMF.md',   framework: 'NIST AI RMF 1.0',          ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_EUAIAct.md',     framework: 'EU AI Act',                ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_ISO27001.md',    framework: 'ISO/IEC 27001:2022',        ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_ISO42001.md',    framework: 'ISO/IEC 42001:2023',        ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_CISControls.md', framework: 'CIS Controls v8.1',        ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_ASVS.md',        framework: 'OWASP ASVS 5.0.0',         ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_ISA62443.md',    framework: 'ISA/IEC 62443',             ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_NISTSP80082.md', framework: 'NIST SP 800-82 Rev 3',     ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_NISTCSF2.md',    framework: 'NIST CSF 2.0',             ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_SOC2.md',        framework: 'SOC 2',                    ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_PCIDSS.md',      framework: 'PCI DSS v4.0',             ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_ENISA.md',       framework: 'ENISA Multilayer Framework', ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_SAMM.md',        framework: 'OWASP SAMM v2.0',          ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_CWE_CVE.md',     framework: 'CWE/CVE',                  ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_MAESTRO.md',     framework: 'MAESTRO',                  ids: DSGAI_IDS },

  // Agentic Skills Top 10 — scaffold only; every row is DRAFT pending SME review (T-A10-03).
  { rel: 'ast-top10/AST_MAESTRO.md',     framework: 'MAESTRO',                  ids: AST_IDS },
  { rel: 'dsgai-2026/DSGAI_AIUC1.md',       framework: 'AIUC-1',                   ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_NHI.md',         framework: 'OWASP NHI Top 10',         ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_SP800218A.md',  framework: 'NIST SP 800-218A',         ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_FedRAMP.md',   framework: 'FedRAMP',                 ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_DORA.md',      framework: 'DORA',                    ids: DSGAI_IDS },
  { rel: 'dsgai-2026/DSGAI_AISVS.md',     framework: 'OWASP AISVS 1.01',         ids: DSGAI_IDS },
];

// ─── Audience role mapping ────────────────────────────────────────────────────

const VALID_AUDIENCES = new Set([
  'developer', 'security-engineer', 'auditor', 'ciso',
  'red-teamer', 'data-engineer', 'ml-engineer', 'ot-engineer', 'compliance',
]);

const ROLE_PATTERNS = [
  [/red.?team/i,          'red-teamer'],
  [/developer/i,          'developer'],
  [/security.?engineer/i, 'security-engineer'],
  [/\bciso\b/i,           'ciso'],
  [/auditor|certif/i,     'auditor'],
  [/compliance|grc/i,     'compliance'],
  [/data.?engineer/i,     'data-engineer'],
  [/ml.?engineer|ai.?engineer|machine.?learn/i, 'ml-engineer'],
  [/ot.?engineer|ics|scada/i, 'ot-engineer'],
  [/risk.?manag|programme.?lead/i, 'ciso'],
  [/threat.?model|soc.?anal|incident/i, 'security-engineer'],
  [/appsec/i,             'security-engineer'],
];

// ─── Parser utilities ─────────────────────────────────────────────────────────

/** Split markdown table row → trimmed cell array (strips leading/trailing empty cells) */
function splitRow(row) {
  return row.split('|').slice(1, -1).map(c => c.trim());
}

/** Extract control ID and URL from a cell that may contain [text](url) or plain text */
function extractIdAndUrl(cell) {
  const link = cell.match(/\[([^\]]+)\]\(([^)]+)\)/);
  if (link) return { text: link[1].trim(), url: link[2].trim() };
  return { text: cell.replace(/\*\*/g, '').trim(), url: null };
}

/** Determine if a string looks like a framework control ID */
function looksLikeId(str) {
  return /^[A-Za-z0-9][A-Za-z0-9.\-:/]+$/.test(str) && str.length <= 40 && !/\s/.test(str);
}

/**
 * Parse the quick-reference summary table.
 * Returns { [id]: { tier, scope, severity } }
 */
function parseQuickRef(content) {
  const result = {};

  // Find the quick-reference summary section
  const sectionMatch = content.match(/##\s+Quick.?reference\s+summary\s*\n([\s\S]*?)(?=\n##\s|\n---\s*\n##)/i);
  if (!sectionMatch) return result;

  const rows = sectionMatch[1].split('\n').filter(l => l.trim().startsWith('|'));
  if (rows.length < 3) return result; // need header + separator + data

  for (const row of rows.slice(2)) {
    const cols = splitRow(row);
    if (!cols.length) continue;

    const idMatch = cols[0].match(/^(LLM|ASI|DSGAI)\d{1,2}/i);
    if (!idMatch) continue;
    const id = idMatch[0].toUpperCase();

    // Severity: look for the Critical/High/Medium/Low cell
    const severityCol = cols.find(c => /^(Critical|High|Medium|Low)$/i.test(c.replace(/\*\*/g, '').trim()));
    const severity = severityCol ? severityCol.replace(/\*\*/g, '').trim() : null;

    // Tier: look for a cell containing Foundational / Hardening / Advanced
    const tierCol = cols.find(c => /foundational|hardening|advanced/i.test(c));
    let tier = 'Foundational';
    if (tierCol) {
      if (/^hardening/i.test(tierCol)) tier = 'Hardening';
      else if (/^advanced/i.test(tierCol)) tier = 'Advanced';
    }

    // Scope: look for Buy/Build/Both cell
    const scopeCol = cols.find(c => /^(build|buy|both)$/i.test(c.replace(/\*\*/g, '').trim()));
    const scope = scopeCol ? scopeCol.replace(/\*\*/g, '').trim() : 'Both';
    const scopeNorm = scope.charAt(0).toUpperCase() + scope.slice(1).toLowerCase();

    result[id] = { tier, scope: scopeNorm, severity };
  }

  return result;
}

/**
 * Extract the body of a vulnerability section (### IDxx … until the next ###,
 * the next ## section, or end).
 *
 * Stopping at `## ` matters for the LAST entry in a file. Stopping only at
 * `### ` let it run on through the file's closing sections, so trailing tables
 * — a summary matrix, the changelog's `| Version | Date |` — were parsed as
 * that entry's control mappings and then extracted into the registries as
 * "controls" (DSGAI21 carried 19 such rows).
 */
function extractSection(content, id) {
  const lines = content.split('\n');
  const idRegex = new RegExp(`^###\\s+${id}\\b`, 'i');
  let start = -1;

  for (let i = 0; i < lines.length; i++) {
    if (idRegex.test(lines[i])) {
      start = i + 1;
    } else if (start !== -1 && /^#{2,3}\s/.test(lines[i])) {
      return lines.slice(start, i).join('\n');
    }
  }

  return start !== -1 ? lines.slice(start).join('\n') : null;
}

/**
 * Find all #### subsections in a section body.
 * Returns { heading: string, body: string }[]
 */
function extractSubsections(sectionBody) {
  const lines = sectionBody.split('\n');
  const subsections = [];
  let current = null;

  for (const line of lines) {
    if (/^####\s+/.test(line)) {
      if (current) subsections.push(current);
      current = { heading: line.replace(/^####\s+/, '').trim(), body: '' };
    } else if (current) {
      current.body += line + '\n';
    }
  }
  if (current) subsections.push(current);
  return subsections;
}

/**
 * Parse a markdown table from text.
 * Returns array of column-arrays (one per data row, skipping header + separator).
 */
function parseTable(text) {
  const rows = text.split('\n').filter(l => l.trim().startsWith('|'));
  if (rows.length < 3) return [];
  return rows.slice(2).map(splitRow).filter(cols => cols.length >= 2);
}

/**
 * Parse MAESTRO-style bold-header layer analysis into mappings.
 * Pattern: **L1 — Foundation Models (originating)**
 */
function parseMaestroLayers(sectionBody, frameworkName, qr) {
  const mappings = [];
  // Match **L1 — Layer Name (role)**  or  **L1 — Layer Name**
  const layerRe = /\*\*(L\d)\s*[—\-–]+\s*([^*(]+?)(?:\s*\([^)]*\))?\*\*/g;
  const seen = new Set();
  let m;
  while ((m = layerRe.exec(sectionBody)) !== null) {
    const layerId   = m[1].trim();
    const layerName = m[2].trim();
    const key       = `${layerId}:${layerName}`;
    if (seen.has(key)) continue;
    seen.add(key);
    // MAESTRO layers come from bold headers rather than a table, so they take
    // the same v2 defaults every other unmigrated row gets — otherwise these
    // 120 rows would carry no confidence field at all and read as exempt.
    mappings.push(applyV2({
      framework:    frameworkName,
      control_id:   layerId,
      control_name: layerName,
      tier:         qr?.tier  ?? 'Foundational',
      scope:        qr?.scope ?? 'Both',
    }, {}));
  }
  return mappings;
}

// ─── Schema v2 ────────────────────────────────────────────────────────────────

/**
 * Schema-v2 relationship vocabulary, from NIST IR 8278A Rev. 1 §3.1:
 * "subset of, intersects with, equal, superset of, or not related to".
 * Stored hyphenated so the value is a stable machine token; the OLIR export
 * expands it back to the spec's spacing.
 */
const OLIR_RELATIONSHIPS = ['equal', 'subset-of', 'superset-of', 'intersects-with', 'not-related-to'];
const OLIR_RATIONALE_TYPES = ['syntactic', 'semantic', 'functional'];
const CONFIDENCE_LEVELS = ['high', 'medium', 'low', 'unreviewed'];

/** Normalise a table cell to a v2 enum value, or undefined if it is not one. */
function v2Enum(cell, allowed) {
  if (!cell) return undefined;
  const v = cell.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z-]/g, '');
  return allowed.includes(v) ? v : undefined;
}

/**
 * Attach schema-v2 fields to a mapping.
 *
 * A row that carries no v2 columns is tagged `confidence: unreviewed` rather
 * than left bare. That is the honest label for the 3,211 rows written before
 * the schema existed: they assert a relationship nobody has typed, scored, or
 * signed. Silence would read as "fine".
 */
function applyV2(mapping, cells) {
  const rel = v2Enum(cells.relationship, OLIR_RELATIONSHIPS);
  const rt = v2Enum(cells.rationale_type, OLIR_RATIONALE_TYPES);
  const conf = v2Enum(cells.confidence, CONFIDENCE_LEVELS);

  if (rel) mapping.relationship = rel;
  if (rt) mapping.rationale_type = rt;
  if (cells.rationale) mapping.rationale = cells.rationale.replace(/\s+/g, ' ').trim();
  if (cells.framework_version) mapping.framework_version = cells.framework_version.trim();
  // IR 8278A Rev. 1 Strength of Relationship: an integer 0-10 (#99 Decision 6).
  // A malformed value is kept as written so validate.js reports it, rather
  // than being dropped silently.
  const strength = (cells.strength || '').trim();
  if (strength) mapping.strength = /^(10|[0-9])$/.test(strength) ? Number(strength) : strength;
  if (/^(true|yes|broad)$/i.test((cells.broad_applicability || '').trim())) {
    mapping.broad_applicability = true;
  }

  mapping.confidence = conf || 'unreviewed';
  mapping.reviewed_by = cells.reviewed_by
    ? cells.reviewed_by.split(/\s*[,;]\s*/).filter((s) => s && !/^\(?unreviewed\)?$/i.test(s))
    : [];
  if (cells.review_date && /^\d{4}-\d{2}-\d{2}$/.test(cells.review_date.trim())) {
    mapping.review_date = cells.review_date.trim();
  }
  return mapping;
}

/**
 * Parse framework control mappings from a vulnerability section body.
 * Returns Mapping[]
 */
/**
 * Map a markdown table's header cells to schema-v2 field names.
 *
 * Files are migrated one at a time, so a table may carry all, some, or none of
 * the v2 columns, in any order. Matching by header name rather than position
 * keeps a partially migrated repo parseable. Order matters below: "rationale
 * type" must be tested before "rationale", or the prose column would win.
 */
function v2HeaderIndex(tableText) {
  const idx = {
    relationship: -1, rationale_type: -1, rationale: -1, confidence: -1,
    framework_version: -1, reviewed_by: -1, review_date: -1, broad_applicability: -1,
    strength: -1,
  };
  const headerLine = tableText.split('\n').find((l) => l.trim().startsWith('|'));
  if (!headerLine) return idx;

  splitRow(headerLine).forEach((cell, i) => {
    const h = cell.toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
    if (/^relationship/.test(h)) idx.relationship = i;
    else if (/^rationale (type|kind)/.test(h)) idx.rationale_type = i;
    else if (/^(rationale|justification)/.test(h)) idx.rationale = i;
    else if (/^confidence/.test(h)) idx.confidence = i;
    else if (/^framework ver|^version/.test(h)) idx.framework_version = i;
    else if (/^reviewed by|^reviewer/.test(h)) idx.reviewed_by = i;
    else if (/^review date/.test(h)) idx.review_date = i;
    else if (/^broad/.test(h)) idx.broad_applicability = i;
    else if (/^strength/.test(h)) idx.strength = i;
  });
  return idx;
}

function parseControlTable(sectionBody, frameworkName, qr) {
  const subsections = extractSubsections(sectionBody);

  // Find the first subsection whose heading is NOT "Mitigations", "Tools", "Cross-ref"
  const mappingSection = subsections.find(s =>
    !/^(mitigations?|tools?|cross.?ref|maturity|roadmap|implementation|scoring|tier|three.?tier)/i.test(s.heading)
  );

  // MAESTRO files use bold layer headers instead of tables — detect and handle
  if (frameworkName === 'MAESTRO' || (mappingSection && /maestro/i.test(mappingSection.heading))) {
    const body = mappingSection ? mappingSection.body : sectionBody;
    const layers = parseMaestroLayers(body, frameworkName, qr);
    if (layers.length) return layers;
  }

  if (!mappingSection) return [];

  const rows = parseTable(mappingSection.body);
  if (!rows.length) return [];

  const header = v2HeaderIndex(mappingSection.body);
  const headerLine = mappingSection.body.split('\n').find((l) => l.trim().startsWith('|'));
  const headerCells = headerLine ? splitRow(headerLine) : [];
  const mappings = [];

  // A section can hold more than one table — LLM_NISTSP80082.md follows its
  // SP 800-82 sections with an SP 800-53 table. The second table's header row
  // reaches us as data, preceded by its own |---|---| separator. Splitting on
  // those separators drops the header rows and gives each table the headers
  // that actually describe its columns.
  const tableRows = [];
  let currentHeader = headerCells;
  for (const cols of rows) {
    if (cols.length && cols.every((c) => /^[-:\s]*$/.test(c))) {
      if (tableRows.length) currentHeader = tableRows.pop().cols;
      continue;
    }
    tableRows.push({ cols, headers: currentHeader });
  }

  for (const { cols, headers: rowHeaders } of tableRows) {
    if (cols.length < 2) continue;

    const col0 = cols[0];
    const col1 = cols[1];
    // `notes` is taken from the last descriptive column. Once a file is
    // migrated to schema v2 the trailing columns are metadata (relationship,
    // confidence, reviewed by, …), so they are skipped — otherwise notes would
    // read "(unreviewed)".
    const v2Cols = new Set(Object.values(header).filter((i) => i >= 0));
    let lastIdx = cols.length - 1;
    while (lastIdx > 1 && v2Cols.has(lastIdx)) lastIdx--;
    const lastCol = cols[lastIdx];

    // Extract control name and ID
    let controlName = '';
    let controlId   = '';
    let controlUrl  = null;

    const id1 = extractIdAndUrl(col1);
    const id0 = extractIdAndUrl(col0);

    // The framework's own identifier shape decides first (#35). Only when the
    // row carries no such identifier do the positional rules below apply.
    const byGrammar = resolveControlId(frameworkName, cols.map((c) => extractIdAndUrl(c).text), rowHeaders);
    let grammarParent = null;

    if (byGrammar) {
      controlId = byGrammar.id;
      controlName = byGrammar.name || registryTitle(frameworkName, byGrammar.id) || '';
      grammarParent = byGrammar.parent;
      controlUrl = (id1.url || id0.url) ?? null;
    } else if (id1.url) {
      // col1 is a link — ID is the link text, name is col0 text
      controlId   = id1.text;
      controlName = id0.text;
      controlUrl  = id1.url;
    } else if (id0.url) {
      // col0 is a link — name + url from col0, try col1 as ID
      controlName = id0.text;
      controlUrl  = id0.url;
      controlId   = looksLikeId(id1.text) ? id1.text : id0.text;
    } else if (looksLikeId(id1.text)) {
      // col1 is a plain control ID
      controlId   = id1.text;
      controlName = id0.text;
    } else {
      // Try to extract CODE from col0 pattern "Name (CODE)"
      const codeMatch = col0.match(/^(.*?)\s*\(([A-Z][A-Z0-9\-]{1,12})\)\s*$/);
      if (codeMatch) {
        controlName = codeMatch[1].trim();
        controlId   = codeMatch[2];
      } else {
        // Fall back: use col1 as ID
        controlId   = id1.text || id0.text;
        controlName = id0.text;
      }
    }

    // Skip separator / header rows that leaked through
    if (!controlId || /^[-:=]+$/.test(controlId) || controlId === controlName && !controlId) continue;
    // Skip rows where the ID is clearly a column heading word
    if (/^(technique|control|practice|category|domain|function|id|name|risk|measure|title|criteria|safeguard|requirement|article|clause|section|code|abbreviation)$/i.test(controlId)) continue;

    const mapping = {
      framework:    frameworkName,
      control_id:   controlId,
      control_name: controlName || controlId,
      tier:         qr?.tier  ?? 'Foundational',
      scope:        qr?.scope ?? 'Both',
    };

    if (controlUrl) mapping.url = controlUrl;
    // CIS rows name both the safeguard and the control it belongs to (#35 A).
    if (grammarParent) mapping.parent = grammarParent;
    // The SP 800-82 files also map the SP 800-53 controls the overlay cites.
    // Those ids are kept, and labelled, so they are not read as 800-82
    // section numbers (#35 B).
    if (frameworkName === 'NIST SP 800-82 Rev 3' && /^[A-Z]{2}-\d{1,2}$/.test(controlId)) {
      mapping.id_source = 'NIST SP 800-53 control cited by the SP 800-82 overlay';
    }

    // Notes: last column if it differs from the ID/name columns and has useful length
    if (cols.length >= 3 && lastCol && lastCol !== controlId && lastCol !== controlName && lastCol.length > 5) {
      mapping.notes = lastCol.replace(/\s+/g, ' ').trim().substring(0, 350);
    } else if (byGrammar && cols.length === 2 && lastIdx !== byGrammar.cellIndex) {
      // Two-column tables ("CC3.2 — Name | requirement") used to keep the
      // requirement by mis-filing it as the control id. Now that the id comes
      // from the grammar, the requirement belongs in notes rather than nowhere.
      const other = extractIdAndUrl(cols[lastIdx]).text;
      if (other && other !== controlName && other.length > 5) {
        mapping.notes = other.replace(/\s+/g, ' ').trim().substring(0, 350);
      }
    }

    // Schema v2: read the columns when a file has been migrated, and tag the
    // row `unreviewed` when it has not.
    applyV2(mapping, {
      relationship:      header.relationship      >= 0 ? cols[header.relationship]      : '',
      rationale_type:    header.rationale_type    >= 0 ? cols[header.rationale_type]    : '',
      rationale:         header.rationale         >= 0 ? cols[header.rationale]         : '',
      confidence:        header.confidence        >= 0 ? cols[header.confidence]        : '',
      framework_version: header.framework_version >= 0 ? cols[header.framework_version] : '',
      reviewed_by:       header.reviewed_by       >= 0 ? cols[header.reviewed_by]       : '',
      review_date:       header.review_date       >= 0 ? cols[header.review_date]       : '',
      broad_applicability: header.broad_applicability >= 0 ? cols[header.broad_applicability] : '',
      strength:          header.strength          >= 0 ? cols[header.strength]          : '',
    });

    mappings.push(mapping);
  }

  return mappings;
}

/**
 * Parse the Tools subsection.
 * Returns Tool[]
 */
function parseTools(sectionBody) {
  const subsections = extractSubsections(sectionBody);
  const toolsSection = subsections.find(s => /^tools?/i.test(s.heading));
  if (!toolsSection) return [];

  const rows = parseTable(toolsSection.body);
  const tools = [];
  const seen  = new Set();

  for (const cols of rows) {
    if (!cols.length) continue;

    const name = extractIdAndUrl(cols[0]).text;
    if (!name || seen.has(name.toLowerCase())) continue;

    // Type: second column, or infer from name
    const typeRaw = (cols[1] || '').toLowerCase();
    const type = typeRaw.includes('commercial') ? 'commercial'
               : typeRaw.includes('both')       ? 'both'
               : 'open-source';

    // URL: look for https:// in any column
    let url = null;
    for (const col of cols) {
      const u = col.match(/https?:\/\/[^\s|)>]+/);
      if (u) { url = u[0].replace(/[)>.,]+$/, ''); break; }
    }

    seen.add(name.toLowerCase());
    const tool = { name, type };
    if (url) tool.url = url;
    tools.push(tool);
  }

  return tools;
}

/**
 * Parse Cross-references subsection.
 * Returns { llm_top10?: string[], agentic_top10?: string[], dsgai_2026?: string[] }
 */
function parseCrossRefs(sectionBody) {
  const subsections = extractSubsections(sectionBody);
  const xref = subsections.find(s => /cross.?ref/i.test(s.heading));
  if (!xref) return {};

  const text = xref.body;
  const llm     = [...new Set(text.match(/\bLLM\d{2}\b/g)    || [])];
  const agentic = [...new Set(text.match(/\bASI\d{2}\b/g)     || [])];
  const dsgai   = [...new Set(text.match(/\bDSGAI\d{2}\b/g)   || [])];

  const refs = {};
  if (llm.length)     refs.llm_top10     = llm;
  if (agentic.length) refs.agentic_top10 = agentic;
  if (dsgai.length)   refs.dsgai_2026    = dsgai;
  return refs;
}

/**
 * Parse the audience from the file-level ## Audience tags section.
 * Returns string[] of valid audience enum values.
 */
function parseAudience(content) {
  const match = content.match(/##\s+(?:audience\s+tags?|target\s+audience)\s*\n([\s\S]*?)(?=\n---|\n##)/i);
  if (!match) return [];

  const audiences = new Set();
  const lines = match[1].split('\n').filter(l => l.trim().startsWith('-'));

  for (const line of lines) {
    const boldMatch = line.match(/\*\*([^*]+)\*\*/);
    if (!boldMatch) continue;
    const role = boldMatch[1].toLowerCase();
    for (const [pat, val] of ROLE_PATTERNS) {
      if (pat.test(role)) { audiences.add(val); break; }
    }
  }

  return [...audiences].filter(a => VALID_AUDIENCES.has(a));
}

// ─── Merge helpers ────────────────────────────────────────────────────────────

function mergeTools(existing, incoming) {
  const seen = new Set(existing.map(t => t.name.toLowerCase()));
  for (const t of incoming) {
    if (!seen.has(t.name.toLowerCase())) {
      existing.push(t);
      seen.add(t.name.toLowerCase());
    }
  }
}

function mergeCrossRefs(existing, incoming) {
  for (const [key, ids] of Object.entries(incoming)) {
    existing[key] = [...new Set([...(existing[key] || []), ...ids])];
  }
}

function mergeTools(existing, supplement) {
  // Append supplemental tools not already present (match by name)
  const names = new Set(existing.map(t => t.name));
  const added = supplement.filter(t => !names.has(t.name));
  return [...existing, ...added];
}

function mergeAudiences(existing, incoming) {
  const s = new Set(existing);
  for (const a of incoming) s.add(a);
  return [...s];
}

/**
 * Write a generated file only when its content changed.
 *
 * Regenerating an unchanged corpus used to truncate and rewrite every output,
 * so anything reading data/entries at the same moment — the parallel test
 * suites, a report script — could read an empty file and fail with
 * "Unexpected end of JSON input". Skipping identical writes removes that
 * window for the common case and leaves mtimes meaningful. Compared
 * EOL-normalised: a CRLF checkout of identical content is not a change.
 */
function writeIfChanged(file, text) {
  const norm = (t) => t.replace(/\r\n/g, '\n');
  if (fs.existsSync(file) && norm(fs.readFileSync(file, 'utf8')) === norm(text)) return false;
  fs.writeFileSync(file, text, 'utf8');
  return true;
}

/**
 * Attach incident evidence to the mapping rows that have any (T-STRAT03).
 *
 * Sparse on purpose: a row with no linked control failure is left exactly as
 * parsed, so an absent field means "no incident evidence", not "not computed".
 * `evidence_count` counts confirmed failures only; drafted ones are listed so
 * a reader can see the review backlog without it inflating the count.
 */
function withEvidence(entryId, mappings, failureIndex) {
  return mappings.map((m) => {
    const ev = evidenceForMapping(failureIndex, entryId, m.framework, m.control_id);
    if (!ev.confirmed.length && !ev.drafted.length) return m;
    return { ...m, evidence_count: ev.evidence_count, evidence: { confirmed: ev.confirmed, drafted: ev.drafted } };
  });
}

// ─── Main ─────────────────────────────────────────────────────────────────────

function main() {
  console.log(`\nOWASP GenAI Crosswalk — generate.js${DRY_RUN ? ' [DRY RUN]' : ''}`);
  console.log('─'.repeat(50));

  // Load incidents index from data/incidents.json if available
  const incidentsFile = path.join(ROOT, 'data', 'incidents.json');
  const incidentsByEntry = {};   // entryId -> [{name, url, year, incident_id}]
  let failureIndex = new Map();  // framework+control -> incidents whose control failed
  if (fs.existsSync(incidentsFile)) {
    const incDb = JSON.parse(fs.readFileSync(incidentsFile, 'utf8'));
    failureIndex = indexFailures(incDb.incidents);
    for (const inc of incDb.incidents) {
      for (const eid of (inc.owasp_entries || [])) {
        if (!incidentsByEntry[eid]) incidentsByEntry[eid] = [];
        incidentsByEntry[eid].push({
          name:        inc.title,
          url:         'https://github.com/GenAI-Security-Project/crosswalk/blob/main/data/incidents.json',
          year:        inc.year,
          incident_id: inc.id,
        });
      }
    }
    console.log(`  Loaded incidents: ${incDb.incidents.length} entries from data/incidents.json`);
  }

  // Load supplemental tools from data/tools-supplement.json if available
  const toolsSupplementFile = path.join(ROOT, 'data', 'tools-supplement.json');
  const toolsSupplement = {};   // entryId -> Tool[]
  if (fs.existsSync(toolsSupplementFile)) {
    const ts = JSON.parse(fs.readFileSync(toolsSupplementFile, 'utf8'));
    for (const [eid, tools] of Object.entries(ts.tools || {})) {
      toolsSupplement[eid] = tools;
    }
    const count = Object.values(ts.tools || {}).reduce((n, t) => n + t.length, 0);
    console.log(`  Loaded tools-supplement: ${count} tool entries from data/tools-supplement.json`);
  }

  // Target IDs
  const targetIds = SINGLE_ID
    ? [SINGLE_ID.toUpperCase()]
    : Object.keys(VULNERABILITIES);

  // Initialise accumulator per ID
  const acc = {};
  for (const id of targetIds) {
    if (!VULNERABILITIES[id]) { console.error(`Unknown ID: ${id}`); process.exit(1); }
    acc[id] = {
      mappings:   [],
      tools:      [],
      crossrefs:  {},
      audiences:  [],
    };
  }

  // Process each framework file
  let filesProcessed = 0;
  for (const { rel, framework, ids } of FRAMEWORK_FILES) {
    const filePath = path.join(ROOT, rel);
    if (!fs.existsSync(filePath)) {
      console.warn(`  SKIP (missing): ${rel}`);
      continue;
    }

    const content = fs.readFileSync(filePath, 'utf8');
    const quickRef = parseQuickRef(content);
    const fileAudience = parseAudience(content);

    let extracted = 0;
    for (const id of ids) {
      if (!acc[id]) continue; // not in target set

      const section = extractSection(content, id);
      if (!section) continue;

      const qr = quickRef[id];

      const mappings = parseControlTable(section, framework, qr);
      const tools    = parseTools(section);
      const xrefs    = parseCrossRefs(section);

      acc[id].mappings.push(...mappings);
      acc[id].tools = mergeTools(acc[id].tools, tools);
      mergeCrossRefs(acc[id].crossrefs, xrefs);
      acc[id].audiences = mergeAudiences(acc[id].audiences, fileAudience);

      if (mappings.length) extracted++;
    }

    console.log(`  [${framework.padEnd(30)}]  ${String(extracted).padStart(2)} / ${ids.length} entries extracted`);
    filesProcessed++;
  }

  console.log(`\n${'─'.repeat(50)}`);
  console.log(`Parsed ${filesProcessed} framework files.`);

  // Write JSON entries
  if (!DRY_RUN) {
    fs.mkdirSync(ENTRIES_DIR, { recursive: true });
  }

  let written = 0;
  let warnings = 0;
  const allEntries = [];

  for (const id of targetIds) {
    const vuln = VULNERABILITIES[id];
    const data = acc[id];

    // Remove self-references from crossrefs
    for (const list of Object.values(data.crossrefs)) {
      const idx = list.indexOf(id);
      if (idx !== -1) list.splice(idx, 1);
    }
    // Remove empty crossref arrays
    for (const key of Object.keys(data.crossrefs)) {
      if (!data.crossrefs[key].length) delete data.crossrefs[key];
    }

    const entry = {
      id,
      name:        vuln.name,
      source_list: vuln.source_list,
      version:     '2026-Q3',
      severity:    vuln.severity,
      aivss_score: AIVSS_SCORES[id] ?? null,
      audience:    data.audiences.length ? data.audiences : defaultAudience(vuln.source_list),
      mappings:    withEvidence(id, data.mappings, failureIndex),
      tools:       mergeTools(data.tools, toolsSupplement[id] || []),
      incidents:   incidentsByEntry[id] || [],
      crossrefs:   data.crossrefs,
      changelog: [
        {
          date:    '2026-03-27',
          version: '1.0.0',
          change:  `Initial entry — generated from OWASP GenAI Crosswalk v1.5.1 mapping files`,
          author:  'OWASP GenAI Data Security Initiative',
        },
        ...(id.startsWith('AST') ? [{
          date:    '2026-08-28',
          version: '1.0.0',
          change:  `Registered by T-A10-01. Name and severity transcribed from ` +
                   `owasp.org/www-project-agentic-skills-top-10/ (verified 2026-08-28). ` +
                   `Mappings are authored by an SME under T-A10-03 and are deliberately empty.`,
          author:  'OWASP GenAI Data Security Initiative',
        }] : []),
        ...(id.startsWith('LLM') ? [{
          date:    '2026-08-28',
          version: '2.0.0',
          change:  `Migrated to the OWASP Top 10 for LLM Applications 2026 — see MIGRATION.md for the 2025 → 2026 entry map`,
          author:  'OWASP GenAI Data Security Initiative',
        }] : []),
      ],
    };

    if (!data.mappings.length) {
      if (id.startsWith('AST')) {
        // Expected: the AST source list is registered (T-A10-01) but its
        // risk→control mappings are expert work (T-A10-03) and not yet
        // authored. Saying so keeps this from reading as a defect, while a
        // zero-mapping entry in any other list still stands out.
        console.log(`  note: ${id} — no mappings yet (awaiting T-A10-03 SME authoring)`);
      } else {
        console.warn(`  WARN: ${id} — no mappings extracted`);
        warnings++;
      }
    }

    const outPath = path.join(ENTRIES_DIR, `${id}.json`);
    const json    = JSON.stringify(entry, null, 2);

    if (DRY_RUN) {
      console.log(`  [dry-run] Would write ${outPath} (${data.mappings.length} mappings, ${data.tools.length} tools)`);
    } else {
      writeIfChanged(outPath, json);
      written++;
    }

    allEntries.push(entry);
  }

  // Write bundled site data for GitHub Pages query interface.
  // Bundle headers are deliberately timestamp-free: docs/ is served straight
  // from main and CI asserts `git diff --exit-code` on these files, so a
  // generated-on date would make every checkout dirty the next day.
  if (!DRY_RUN && !SINGLE_ID) {
    const PKG_VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;
    const docsDir = path.join(ROOT, 'docs');
    fs.mkdirSync(docsDir, { recursive: true });
    const siteDataPath = path.join(docsDir, 'data.js');
    const siteData = [
      `// Auto-generated by scripts/generate.js — do not edit manually`,
      `// Source: OWASP GenAI Crosswalk v${PKG_VERSION}`,
      `// Entries: ${allEntries.length}`,
      `window.CROSSWALK_DATA = ${JSON.stringify(allEntries, null, 2)};`,
    ].join('\n');
    writeIfChanged(siteDataPath, siteData);
    console.log(`Written docs/data.js (${allEntries.length} entries bundled for site)`);

    // ── Build backlink index: framework control_id → OWASP entries ──
    const backlinks = {};
    allEntries.forEach(entry => {
      (entry.mappings || []).forEach(m => {
        const key = m.framework + '::' + m.control_id;
        if (!backlinks[key]) {
          backlinks[key] = {
            framework: m.framework,
            control_id: m.control_id,
            control_name: m.control_name,
            entries: []
          };
        }
        // Avoid duplicates
        if (!backlinks[key].entries.some(e => e.id === entry.id)) {
          backlinks[key].entries.push({
            id: entry.id,
            name: entry.name,
            source_list: entry.source_list,
            severity: entry.severity,
            tier: m.tier,
            scope: m.scope,
            notes: m.notes || null
          });
        }
      });
    });
    const backlinksArray = Object.values(backlinks).sort((a, b) => {
      if (a.framework !== b.framework) return a.framework.localeCompare(b.framework);
      return a.control_id.localeCompare(b.control_id);
    });
    const backlinksPath = path.join(ROOT, 'data', 'backlinks.json');
    writeIfChanged(backlinksPath, JSON.stringify(backlinksArray, null, 2));
    console.log(`Written data/backlinks.json (${backlinksArray.length} control backlinks)`);

    // ── Bundle backlinks for site ──
    const siteBacklinksPath = path.join(docsDir, 'backlinks.js');
    const siteBacklinks = [
      `// Auto-generated by scripts/generate.js — do not edit manually`,
      `// Backlinks: ${backlinksArray.length}`,
      `window.CROSSWALK_BACKLINKS = ${JSON.stringify(backlinksArray, null, 2)};`,
    ].join('\n');
    writeIfChanged(siteBacklinksPath, siteBacklinks);
    console.log(`Written docs/backlinks.js (${backlinksArray.length} backlinks bundled for site)`);

    // ── Bundle framework registry for site ──
    const fwDir = path.join(ROOT, 'data', 'frameworks');
    const fwRegistry = [];
    if (fs.existsSync(fwDir)) {
      const fwFiles = fs.readdirSync(fwDir).filter(f => f.endsWith('.json'));
      fwFiles.forEach(f => {
        try {
          const fw = JSON.parse(fs.readFileSync(path.join(fwDir, f), 'utf8'));
          fwRegistry.push(fw);
        } catch (e) {
          console.warn(`  WARN: could not parse ${f}: ${e.message}`);
        }
      });
    }
    if (fwRegistry.length) {
      const fwRegistryPath = path.join(docsDir, 'frameworks-registry.js');
      const fwRegistryData = [
        `// Auto-generated by scripts/generate.js — do not edit manually`,
        `// Frameworks: ${fwRegistry.length}`,
        `window.CROSSWALK_FRAMEWORKS = ${JSON.stringify(fwRegistry, null, 2)};`,
      ].join('\n');
      writeIfChanged(fwRegistryPath, fwRegistryData);
      console.log(`Written docs/frameworks-registry.js (${fwRegistry.length} frameworks)`);
    }

    // ── Bundle incidents for site ──
    if (fs.existsSync(incidentsFile)) {
      const incDb = JSON.parse(fs.readFileSync(incidentsFile, 'utf8'));
      const incPath = path.join(docsDir, 'incidents.js');
      const incData = [
        `// Auto-generated by scripts/generate.js — do not edit manually`,
        `// Incidents: ${incDb.incidents.length}`,
        `window.CROSSWALK_INCIDENTS = ${JSON.stringify(incDb.incidents, null, 2)};`,
      ].join('\n');
      writeIfChanged(incPath, incData);
      console.log(`Written docs/incidents.js (${incDb.incidents.length} incidents)`);
    }
  }

  // Back-reference blocks in the mapping Markdown (T-FIX02). They sit outside
  // every entry section, so they never feed the parse above; they are written
  // here so CI's generator-reproducibility diff catches a stale block.
  if (!DRY_RUN && !SINGLE_ID) {
    const changed = backrefs.run({ root: ROOT });
    console.log(`Back-references: ${changed.length} mapping file(s) updated`);

    // The AIBOM index (T-AIBOM01) is built from the entries just written, so
    // it runs last; CI's generator-reproducibility diff covers it.
    const indexChanged = aibomIndex.run({ root: ROOT });
    console.log(`AIBOM index: data/exports/aibom-index.json ${indexChanged ? 'updated' : 'unchanged'}`);
  }

  console.log(`\n${'─'.repeat(50)}`);
  if (DRY_RUN) {
    console.log(`Dry run complete. ${targetIds.length} entries would be written.`);
  } else {
    console.log(`Written ${written} entries to data/entries/`);
  }
  if (warnings) console.log(`Warnings: ${warnings} entries had 0 mappings — check source files.`);
  console.log();
}

function defaultAudience(sourceList) {
  if (sourceList === 'LLM-Top10-2026')    return ['developer', 'security-engineer', 'red-teamer', 'auditor'];
  if (sourceList === 'Agentic-Top10-2026') return ['security-engineer', 'ciso', 'red-teamer', 'auditor'];
  return ['security-engineer', 'data-engineer', 'auditor', 'compliance'];
}

main();
