import fs from 'node:fs';
import path from 'node:path';
import SmilesDrawer from 'smiles-drawer';

const CHAPTERS_DIR = path.resolve('src/data/chapters');

function collectSmiles(node, currentPath, out) {
  if (Array.isArray(node)) {
    node.forEach((item, idx) => collectSmiles(item, `${currentPath}[${idx}]`, out));
    return;
  }
  if (node && typeof node === 'object') {
    if (node.kind === 'smiles' && typeof node.smiles === 'string') {
      out.push({ path: currentPath, label: node.label || '', smiles: node.smiles });
    }
    for (const [k, v] of Object.entries(node)) {
      collectSmiles(v, `${currentPath}.${k}`, out);
    }
  }
}

const files = fs
  .readdirSync(CHAPTERS_DIR)
  .filter((f) => f.endsWith('.json'))
  .sort();

let total = 0;
let passed = 0;
let failed = 0;
const failures = [];

for (const file of files) {
  const fullPath = path.join(CHAPTERS_DIR, file);
  const json = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
  const entries = [];
  collectSmiles(json, file, entries);
  for (const entry of entries) {
    total += 1;
    try {
      const tree = SmilesDrawer.Parser.parse(entry.smiles);
      if (!tree) throw new Error('Empty parse tree');
      passed += 1;
    } catch (err) {
      failed += 1;
      failures.push({
        file,
        path: entry.path,
        label: entry.label,
        smiles: entry.smiles,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }
}

console.log(`smiles-drawer Parser check: total=${total}, passed=${passed}, failed=${failed}`);
if (failed > 0) {
  for (const f of failures) {
    console.error(`  FAIL: ${f.file} | ${f.label} | ${f.smiles} -> ${f.error}`);
  }
  process.exit(1);
}
