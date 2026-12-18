// Validador de salida (plan 14.1). Se ejecuta al final de `npm run build`.
// Modo estricto: STRICT_PUBLISH=1 (lo usa scripts/build-strict.mjs).
import { existsSync } from 'node:fs';
import { promises as fs } from 'node:fs';
import { join, relative } from 'node:path';
import { ROUTES, isIndexable } from '../src/config/seo.mjs';
import { site } from '../src/config/site.mjs';

const DIST = join(process.cwd(), 'dist');
const STRICT = process.env.STRICT_PUBLISH === '1';
const errors = [];
const warnings = [];

const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);
const rel = (file) => relative(DIST, file).split('\\').join('/');

async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

function outputFileFor(path) {
  if (path === '/404/') return join(DIST, '404.html');
  return join(DIST, ...path.split('/').filter(Boolean), 'index.html');
}

if (!existsSync(DIST)) {
  console.error('validate-site: falta la carpeta dist/. Ejecutá `npm run build` primero.');
  process.exit(1);
}

// 1. Archivos requeridos
for (const route of ROUTES) {
  const file = outputFileFor(route.path);
  if (!existsSync(file)) fail(`Falta la página de la ruta ${route.path}: ${rel(file)}`);
}
for (const req of ['404.html', 'sitemap.xml', 'robots.txt', 'favicon.svg', 'og-default.png']) {
  if (!existsSync(join(DIST, req))) fail(`Falta ${req} en dist/`);
}

const allFiles = await walk(DIST);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));
const htmlByFile = new Map(await Promise.all(htmlFiles.map(async (f) => [f, await fs.readFile(f, 'utf8')])));

for (const [file, html] of htmlByFile) {
  const name = rel(file);
  const route = ROUTES.find((r) => outputFileFor(r.path) === file);

  // 2. Metadatos obligatorios en páginas indexables
  if (route && isIndexable(route)) {
    const count = (re) => (html.match(re) || []).length;
    if (count(/<title>/g) !== 1) fail(`${name}: debe tener exactamente un <title>`);
    if (count(/<meta\s+name="description"/g) !== 1) fail(`${name}: debe tener exactamente una meta description`);
    if (count(/<link\s+rel="canonical"/g) !== 1) fail(`${name}: debe tener exactamente un canonical`);
    if (count(/<h1[\s>]/g) !== 1) fail(`${name}: debe tener exactamente un <h1>`);
    for (const prop of ['og:title', 'og:description', 'og:image']) {
      if (!html.includes(`property="${prop}"`)) fail(`${name}: falta ${prop}`);
    }

    // 3. Longitudes de título y descripción
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] ?? '';
    if (title.length > 60) fail(`${name}: el título tiene ${title.length} caracteres (máximo 60)`);
    const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1] ?? '';
    if (desc.length < 70 || desc.length > 160) fail(`${name}: la descripción tiene ${desc.length} caracteres (70–160)`);
  }

  // 4. Enlaces internos
  for (const m of html.matchAll(/\shref="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const target = m[1];
    if (target.startsWith('//')) continue;
    const candidates = target.endsWith('/')
      ? [join(DIST, target, 'index.html')]
      : [join(DIST, target), join(DIST, target, 'index.html')];
    if (!candidates.some((c) => existsSync(c))) fail(`${name}: enlace interno roto ${target}`);
  }

  // 5. ids duplicados e <img> sin alt
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) fail(`${name}: id duplicados: ${[...new Set(dupes)].join(', ')}`);
  for (const img of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt=/.test(img[0])) fail(`${name}: <img> sin atributo alt`);
  }

  // 6. Seguridad y CSP
  if (/\sstyle="/.test(html)) fail(`${name}: contiene atributos style="`);
  if (/<style[\s>]/.test(html)) fail(`${name}: contiene bloque <style>`);
  for (const s of html.matchAll(/<script\b([^>]*)>/g)) {
    if (/\ssrc=/.test(s[1]) || /type="application\/ld\+json"/.test(s[1])) continue;
    fail(`${name}: <script> en línea (no permitido por CSP)`);
  }
  if (/\son[a-z]+="/i.test(html)) fail(`${name}: contiene manejadores inline (on…=)`);
  if (/javascript:/i.test(html)) fail(`${name}: contiene javascript:`);
  const httpRefs = html.replace(/http:\/\/localhost/g, '').replace(/http:\/\/www\.w3\.org\//g, '');
  if (/http:\/\//.test(httpRefs)) fail(`${name}: contiene http:// (solo https)`);

  // 7. Textos prohibidos
  if (/lorem/i.test(html)) fail(`${name}: aparece «lorem»`);
  for (const bad of ['TODO', 'TBD', '[PENDIENTE', '{{', 'undefined', 'NaN', '[object Object]']) {
    if (html.includes(bad)) fail(`${name}: aparece el texto prohibido «${bad}»`);
  }
}

// 8. Sitemap: solo URLs indexables
const sitemap = await fs.readFile(join(DIST, 'sitemap.xml'), 'utf8');
const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const expected = ROUTES.filter(isIndexable).map((r) => r.path);
for (const p of sitemapPaths) {
  if (!expected.includes(p)) fail(`sitemap.xml: ${p} no debe figurar (noindex o ruta inexistente)`);
}
for (const p of expected) {
  if (!sitemapPaths.includes(p)) fail(`sitemap.xml: falta ${p}`);
}

// 9. Tamaños: aviso por archivo > 500 kB, error si el JS total supera 8 kB
let jsTotal = 0;
for (const file of allFiles) {
  const { size } = await fs.stat(file);
  if (size > 500 * 1024) warn(`${rel(file)} supera 500 kB`);
  if (file.endsWith('.js')) jsTotal += size;
}
if (jsTotal > 8 * 1024) fail(`El JS total es ${(jsTotal / 1024).toFixed(1)} kB (máximo 8 kB)`);

// 10. Datos pendientes: error en modo estricto, aviso en modo normal
const pendientes = [];
if (site.url == null) pendientes.push('site.url es null (P-1)');
if (!site.contact.email && !site.contact.whatsapp) pendientes.push('contact.email y contact.whatsapp son null (P-16)');
if (site.support.hoursMode == null) pendientes.push('support.hoursMode es null (P-2)');
if (site.legalValidated !== true) pendientes.push('legalValidated es false (P-7)');
for (const pending of pendientes) {
  if (STRICT) fail(`Modo estricto: ${pending}`);
  else warn(pending);
}
if (STRICT) {
  const legalLinked = [...htmlByFile.values()].some((html) => /href="\/(privacidad|terminos)\//.test(html));
  if (site.legalValidated !== true && legalLinked) {
    fail('Modo estricto: las páginas legales están enlazadas con legalValidated=false');
  }
  for (const [file, html] of htmlByFile) {
    if (html.includes('localhost')) fail(`${rel(file)}: contiene «localhost»`);
  }
}

for (const w of warnings) console.warn(`validate-site: aviso: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`validate-site: ERROR: ${e}`);
  console.error(`validate-site: ${errors.length} error(es)`);
  process.exit(1);
}
console.log(`validate-site: OK (${htmlFiles.length} páginas${STRICT ? ', modo estricto' : ''}; ${warnings.length} aviso(s))`);
