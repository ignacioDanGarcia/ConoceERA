import { readFile, mkdir, copyFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Copia los iconos de la lista cerrada (§4.8) desde lucide-static a src/assets/icons/.
const ICONS = [
  'file-spreadsheet', 'users', 'book-open', 'calendar-clock', 'shield-check', 'clock',
  'history', 'file-down', 'layers', 'sliders-horizontal', 'check', 'chevron-down', 'menu',
  'x', 'mail', 'message-circle', 'arrow-right', 'graduation-cap', 'building-2', 'life-buoy',
  'server', 'refresh-cw', 'user-x', 'calculator', 'copy', 'info', 'triangle-alert',
  'calendar-x', 'leaf', 'table-2', 'circle-check',
];

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'node_modules', 'lucide-static', 'icons');
const target = join(root, 'src', 'assets', 'icons');

await mkdir(target, { recursive: true });
for (const name of ICONS) {
  await copyFile(join(source, `${name}.svg`), join(target, `${name}.svg`));
}
console.log(`copy-icons: ${ICONS.length} iconos copiados a src/assets/icons`);
