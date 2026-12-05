/**
 * Copies the Slip Arrows web build into public/slip-arrows/play/index.html.
 *   node scripts/sync-slip-arrows.mjs [path/to/slip-arrows/dist/index.html]
 * Default source: ../slip-arrows/dist/index.html (the game repo next to this one).
 * Adds a source note, a canonical link to the product page and noindex, so the bare
 * game page does not compete with /slip-arrows/ in search. Re-run after every game update.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.resolve(process.argv[2] ?? path.join(root, '..', 'slip-arrows', 'dist', 'index.html'));
const out = path.join(root, 'public', 'slip-arrows', 'play', 'index.html');

let html = readFileSync(src, 'utf8');
const note =
  '<!-- Slip Arrows web build. Do not edit here: this file is a copy of slip-arrows/dist/index.html\n' +
  '     (built by `npm run build:game` in the game repo). Refresh with: node scripts/sync-slip-arrows.mjs -->';
const head =
  '<link rel="canonical" href="https://omeryasironal.com/slip-arrows/">\n' +
  '<meta name="robots" content="noindex, follow">';
if (!/^<!doctype html>/i.test(html)) throw new Error(`${src}: expected <!doctype html> at the start`);
html = html.replace(/^<!doctype html>/i, (m) => `${m}\n${note}`);
if (!/<head>/i.test(html)) throw new Error(`${src}: no <head>`);
html = html.replace(/<head>/i, (m) => `${m}\n${head}`);
mkdirSync(path.dirname(out), { recursive: true });
writeFileSync(out, html);
console.log(`${path.relative(root, out)} <- ${src} (${html.length} bytes)`);
