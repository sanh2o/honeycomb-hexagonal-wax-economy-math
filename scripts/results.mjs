import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unitPolygonPerimeter, sharedWallWax, waxPenaltyPct } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.shapes.map(s => ({ ...s, per: unitPolygonPerimeter(s.sides), wax: sharedWallWax(s.sides), pen: waxPenaltyPct(s.sides) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['shape,full_perimeter,wax_per_cell,penalty_pct,area_fill', ...rows.map(r => `"${r.name}",${r.per.toFixed(4)},${r.wax.toFixed(4)},${r.pen.toFixed(2)},${r.fill}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Why Bees Built Hexagons (Hales Proof)', '',
  `Unit-area hexagons cost **${rows[0].wax.toFixed(3)}** shared wall units per cell — saving **${rows[1].pen.toFixed(2)}%** vs squares and **${rows[2].pen.toFixed(2)}%** vs triangles.`, '',
  '## What This Calculation Cannot Say',
  '- 2D cross-section omits 3D rhombic base geometry.', ''
].join('\n'));
console.log('Wrote honeycomb results');
