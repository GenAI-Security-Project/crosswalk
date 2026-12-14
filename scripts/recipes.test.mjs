/**
 * Checks on shared/RECIPES.md and the web app's copy of it.
 *
 * The recipes are the crosswalk's implementation guidance, so they are held to
 * the structure the file promises ("How to use this file"): every recipe has a
 * Threat, Architecture, Implementation, Validation, Limitations and Crosswalk
 * section, and its Python parses. The web app's Recipes page does not read the
 * Markdown; it carries its own RECIPES_DATA array in docs/index.html, so this
 * also fails when the two drift apart (id, title, part, threat text, risk IDs).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MD = readFileSync(path.join(ROOT, 'shared', 'RECIPES.md'), 'utf8');
const HTML = readFileSync(path.join(ROOT, 'docs', 'index.html'), 'utf8');
const RISK_ID = /\b(?:LLM|ASI|DSGAI|AST)\d{2}\b/g;
const SECTIONS = ['Threat', 'Architecture', 'Implementation', 'Validation', 'Limitations', 'Crosswalk'];

/** Split RECIPES.md into recipes, with the Part each one sits under and its code blocks. */
function parseRecipes(md) {
  const recipes = [];
  let part = null, cur = null, fence = null;
  const lines = md.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (fence) {
      if (/^```\s*$/.test(line)) { cur?.code.push(fence); fence = null; }
      else fence.src.push(line);
      continue;
    }
    const open = line.match(/^```(\w*)/);
    if (open) { fence = { lang: open[1], line: i + 1, src: [] }; continue; }
    const p = line.match(/^#{1,2} Part \d+ — (.+)$/);
    if (p) { part = p[1].trim(); cur = null; continue; }
    const r = line.match(/^#{2,3} Recipe ([A-Z]-\d{2}): (.+)$/);
    if (r) { cur = { id: r[1], title: r[2].trim(), part, body: [], code: [] }; recipes.push(cur); continue; }
    if (/^#{1,2} /.test(line)) { cur = null; continue; }
    if (cur) cur.body.push(line);
  }
  for (const rec of recipes) {
    const text = rec.body.join('\n');
    rec.sections = SECTIONS.filter(s => new RegExp(`^\\*\\*${s}[^*]*:\\*\\*`, 'm').test(text));
    const t = text.match(/^\*\*Threat:\*\*([\s\S]*?)(?:\n\s*\n|\n\*\*)/m);
    rec.threat = t ? t[1].replace(/\s+/g, ' ').trim() : '';
  }
  return recipes;
}

/** The web app's RECIPES_DATA literal, evaluated in an empty context. */
function webRecipes(html) {
  const m = html.match(/var RECIPES_DATA = (\[[\s\S]*?\n  \]);/);
  assert.ok(m, 'RECIPES_DATA not found in docs/index.html');
  // JSON round-trip: objects from another context fail deepStrictEqual on prototype alone.
  return JSON.parse(JSON.stringify(vm.runInNewContext(m[1])));
}

const recipes = parseRecipes(MD);
const uniq = a => [...new Set(a)];

test('RECIPES.md has recipes, each with every promised section', () => {
  assert.ok(recipes.length >= 21, `expected at least 21 recipes, found ${recipes.length}`);
  const missing = recipes
    .map(r => [r.id, SECTIONS.filter(s => !r.sections.includes(s))])
    .filter(([, m]) => m.length);
  assert.deepEqual(missing, [], 'recipes missing sections');
});

test('recipe risk IDs name entries that exist', () => {
  const known = new Set(readdirSync(path.join(ROOT, 'data', 'entries')).map(f => f.replace(/\.json$/, '')));
  const unknown = recipes.flatMap(r => (r.threat.match(RISK_ID) || []).filter(id => !known.has(id)).map(id => `${r.id}: ${id}`));
  assert.deepEqual(unknown, []);
});

test('recipe code avoids datetime.utcnow(), deprecated since Python 3.12', () => {
  const hits = recipes.flatMap(r => r.code.filter(c => /datetime\.utcnow\(/.test(c.src.join('\n'))).map(c => `${r.id} (line ${c.line})`));
  assert.deepEqual(hits, []);
});

test('every Python block in RECIPES.md parses', (t) => {
  const blocks = recipes.flatMap(r => r.code.filter(c => /^py(thon)?$/.test(c.lang)).map(c => ({ where: `${r.id} line ${c.line}`, src: c.src.join('\n') })));
  assert.ok(blocks.length > 0, 'no Python blocks found');
  const checker = 'import ast,json,sys\nbad=[]\nfor b in json.load(sys.stdin):\n    try: ast.parse(b["src"])\n    except SyntaxError as e: bad.append(f"{b[\'where\']}: {e.msg} (block line {e.lineno})")\nprint(json.dumps(bad))';
  const py = ['python3', 'python'].map(cmd => ({ cmd, r: spawnSync(cmd, ['-I', '-c', checker], { input: JSON.stringify(blocks), encoding: 'utf8', timeout: 60000 }) }))
    .find(({ r }) => r.status === 0);
  if (!py) { t.skip('no Python interpreter on PATH'); return; }
  assert.deepEqual(JSON.parse(py.r.stdout), []);
});

test('web app RECIPES_DATA matches RECIPES.md', () => {
  const web = webRecipes(HTML);
  const norm = s => s.replace(/\s+/g, ' ').trim();
  assert.deepEqual(web.map(w => w.id), recipes.map(r => r.id), 'recipe ids or order differ');
  for (const r of recipes) {
    const w = web.find(x => x.id === r.id);
    assert.equal(w.title, r.title, `${r.id}: title`);
    assert.equal(w.part, r.part, `${r.id}: part`);
    assert.equal(norm(w.threat), r.threat, `${r.id}: threat text`);
    assert.deepEqual(w.risks, uniq(r.threat.match(RISK_ID) || []), `${r.id}: risk IDs`);
  }
});
