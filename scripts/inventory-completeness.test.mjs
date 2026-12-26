/**
 * inventory-completeness.test.mjs — A verified total survives a re-run.
 *
 * inventory-completeness.js runs as part of `npm run ci` and rewrites every
 * registry's `inventory_completeness` block. Its report asks a human to fill in
 * `total` and re-run the script, so a re-run must keep what they filled in.
 *
 * Runs against a temp copy: the script writes to data/frameworks/.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const VERIFIED = {
  status: 'complete',
  included: 2,
  total: 2,
  note: 'Counted against the published document.',
  source: 'https://example.org/framework/v1',
};

function registry(overrides = {}) {
  return {
    id: 'test-fw',
    name: 'Test Framework',
    url: 'https://example.org/framework',
    controls: [
      { control_id: 'T-1', kind: 'control', name: 'One' },
      { control_id: 'T-2', kind: 'control', name: 'Two' },
    ],
    ...overrides,
  };
}

/** Run the script in a temp repo holding one registry; return what it wrote. */
function run(t, reg) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'inventory-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  for (const d of ['scripts', 'data/entries', 'data/frameworks']) {
    fs.mkdirSync(path.join(tmp, d), { recursive: true });
  }
  const script = path.join(tmp, 'scripts', 'inventory-completeness.js');
  fs.copyFileSync(path.join(ROOT, 'scripts', 'inventory-completeness.js'), script);
  const file = path.join(tmp, 'data', 'frameworks', 'test-fw.json');
  fs.writeFileSync(file, JSON.stringify(reg, null, 2) + '\n');

  const res = spawnSync(process.execPath, [script], { encoding: 'utf8' });
  assert.equal(res.status, 0, res.stderr);
  return {
    block: JSON.parse(fs.readFileSync(file, 'utf8')).inventory_completeness,
    report: fs.readFileSync(path.join(tmp, 'reports', 'inventory-completeness.md'), 'utf8'),
    stderr: res.stderr,
  };
}

test('a block with a verified total is left as it was', (t) => {
  const { block } = run(t, registry({ inventory_completeness: VERIFIED }));
  assert.deepEqual(block, VERIFIED);
});

test('the report shows a verified total and does not list it for research', (t) => {
  const { report } = run(t, registry({ inventory_completeness: VERIFIED }));
  assert.match(report, /\| Test Framework \| `complete` \| 2 \| 2 \|/);
  assert.doesNotMatch(report, /\| Test Framework \| 2 \| test-fw\.json \|/);
});

test('a complete inventory whose controls no longer add up is reported', (t) => {
  const reg = registry({ inventory_completeness: VERIFIED });
  reg.controls.push({ control_id: 'T-3', kind: 'control', name: 'Three' });
  const { stderr } = run(t, reg);
  assert.match(stderr, /test-fw\.json.*3.*2/);
});

test('a registry without a verified total is still annotated', (t) => {
  const { block } = run(t, registry());
  assert.equal(block.status, 'unknown');
  assert.equal(block.included, 2);
  assert.equal(block.total, null);
});

test('ids retired from the framework do not count as a mismatch', (t) => {
  const reg = registry({ inventory_completeness: VERIFIED });
  reg.controls.push({ control_id: 'T-0', kind: 'control', name: 'Old', source_status: 'absent-from-test-fw-v1' });
  const { stderr } = run(t, reg);
  assert.equal(stderr, '');
});
