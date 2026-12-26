/**
 * Copies the Skyflock browser sample (first place on the map, no ads) into public/skyflock/play/index.html.
 *   node scripts/sync-skyflock.mjs [path/to/slip-arrows/dist/ornek.html]
 * Default source: ../slip-arrows/dist/ornek.html (the game repo next to this one).
 * Adds a source note and noindex, so the bare game page stays out of search (the product page
 * /skyflock/ is the indexed one). No canonical: Google advises against combining noindex with a
 * canonical to another URL. Re-run after every game update.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.resolve(process.argv[2] ?? path.join(root, '..', 'slip-arrows', 'dist', 'ornek.html'));
const out = path.join(root, 'public', 'skyflock', 'play', 'index.html');

let html = readFileSync(src, 'utf8');
const note =
  '<!-- Skyflock browser sample. Do not edit here: this file is a copy of slip-arrows/dist/ornek.html\n' +
  '     (built by `node scripts/build.mjs --ornek` in the game repo). Refresh with: node scripts/sync-skyflock.mjs -->';
const head = '<meta name="robots" content="noindex, follow">';
if (!/^<!doctype html>/i.test(html)) throw new Error(`${src}: expected <!doctype html> at the start`);
html = html.replace(/^<!doctype html>/i, (m) => `${m}\n${note}`);
if (!/<head>/i.test(html)) throw new Error(`${src}: no <head>`);
html = html.replace(/<head>/i, (m) => `${m}\n${head}`);
mkdirSync(path.dirname(out), { recursive: true });
writeFileSync(out, html);
console.log(`${path.relative(root, out)} <- ${src} (${html.length} bytes)`);
