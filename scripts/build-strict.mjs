// Build de publicación con validación estricta (plan 12.3 y 14.1).
// Falla mientras queden datos pendientes en src/config/site.mjs.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const env = { ...process.env, STRICT_PUBLISH: '1' };
const run = (file, args = []) => spawnSync(process.execPath, [file, ...args], { stdio: 'inherit', env });

const astro = run(path.join(scriptsDir, '..', 'node_modules', 'astro', 'bin', 'astro.mjs'), ['build']);
if (astro.status !== 0) process.exit(astro.status ?? 1);

const validate = run(path.join(scriptsDir, 'validate-site.mjs'));
process.exit(validate.status ?? 1);
