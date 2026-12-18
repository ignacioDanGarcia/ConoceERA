// Genera los recursos de marca de public/ a partir de src/assets/brand/isotipo.svg.
import { readFile, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';
import { site } from '../src/config/site.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const isotipoPath = path.join(root, 'src', 'assets', 'brand', 'isotipo.svg');
const publicDir = path.join(root, 'public');

const BG = '#38594a';
const CREAM = '#f4f0e3';

const isotipoSvg = await readFile(isotipoPath, 'utf8');

await copyFile(isotipoPath, path.join(publicDir, 'favicon.svg'));

await sharp(Buffer.from(isotipoSvg))
  .resize(180, 180)
  .png()
  .toFile(path.join(publicDir, 'apple-touch-icon.png'));

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}"/>
  <svg x="270" y="215" width="200" height="200" viewBox="0 0 48 48">
    ${isotipoSvg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}
  </svg>
  <text x="510" y="315" font-family="Georgia, serif" font-size="72" font-weight="700" fill="${CREAM}">${site.brand.name}</text>
  <text x="512" y="370" font-family="Arial, sans-serif" font-size="30" fill="${CREAM}">${site.brand.parentLine}</text>
</svg>`;

await sharp(Buffer.from(ogSvg))
  .png()
  .toFile(path.join(publicDir, 'og-default.png'));

console.log('assets: favicon.svg, apple-touch-icon.png (180x180), og-default.png (1200x630) generados');
