// Calcula el contraste WCAG de los pares de texto/fondo de src/styles/tokens.css (plan 4.2).
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const css = await readFile(path.join(root, 'src', 'styles', 'tokens.css'), 'utf8');

const tokens = Object.fromEntries(
  [...css.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-f]{6})\s*;/gi)].map((m) => [m[1], m[2]]),
);

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [texto, fondo, mínimo]. 4.5 = texto normal; 3 = texto grande o componentes de UI.
const PAIRS = [
  ['ink', 'bg', 4.5], ['ink', 'paper', 4.5],
  ['ink-soft', 'bg', 4.5], ['ink-soft', 'paper', 4.5],
  ['on-dark', 'green-800', 4.5], ['on-dark', 'forest-900', 4.5],
  ['on-dark-soft', 'forest-900', 4.5], ['on-dark-soft', 'green-800', 4.5],
  ['earth-800', 'paper', 4.5], ['earth-950', 'wood', 4.5],
  ['terracotta-ink', 'paper', 4.5], ['terracotta-ink', 'bg', 3],
  ['field-border', 'paper', 3], ['field-border', 'bg', 3],
  ['focus', 'bg', 3],
  ['danger', 'paper', 4.5], ['danger', 'danger-soft', 4.5],
  ['warning', 'paper', 4.5], ['warning', 'warning-soft', 4.5],
];

let failures = 0;
for (const [fg, bg, min] of PAIRS) {
  if (!tokens[fg] || !tokens[bg]) {
    console.error(`check-contrast: falta el token --${!tokens[fg] ? fg : bg} en tokens.css`);
    process.exit(1);
  }
  const r = ratio(tokens[fg], tokens[bg]);
  const ok = r >= min;
  if (!ok) failures += 1;
  console.log(`${ok ? 'OK  ' : 'FALLA'} --${fg} sobre --${bg}: ${r.toFixed(2)}:1 (mínimo ${min})`);
}

if (failures > 0) {
  console.error(`check-contrast: ${failures} par(es) por debajo del mínimo`);
  process.exit(1);
}
console.log(`check-contrast: OK (${PAIRS.length} pares)`);
