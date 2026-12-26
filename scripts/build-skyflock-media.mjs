/**
 * Builds the Skyflock product-page media from real game captures (deterministic: same inputs,
 * same sharp version, same bytes). Run from the repo root:
 *   node scripts/build-skyflock-media.mjs [path/to/slip-arrows]
 * Default game repo: ../slip-arrows. Inputs are the game's own store captures
 * (store/suru/ham/, made by its scripts/store/suru-gorsel.mjs) and its assets/icon.png.
 * Outputs (committed) in public/skyflock/:
 *   og-en.png, og-tr.png   1200x630 share cards (icon, name, tagline, two board captures)
 *   poster-*.webp          click-to-play poster for the embedded web version
 *   shot-*.webp            page screenshots (600 px wide)
 * Re-run after the game's look changes and commit the outputs.
 */
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const game = path.resolve(process.argv[2] ?? path.join(root, '..', 'slip-arrows'));
const out = path.join(root, 'public', 'skyflock');
mkdirSync(out, { recursive: true });

const LANGS = ['en', 'tr'];
const NAMES = { home: 2, combine: 3, place: 4, map: 5, book: 6 };
const SRC = {};
for (const l of LANGS) {
  SRC[`draw-${l}`] = `store/suru/ham/${l}/1.png`;
  for (const [n, no] of Object.entries(NAMES)) SRC[`${n}-${l}`] = `store/suru/ham/${l}/${no}.png`;
}
for (const [k, rel] of Object.entries(SRC)) {
  const p = path.join(game, rel);
  if (!existsSync(p)) throw new Error(`missing ${k}: ${p}`);
  SRC[k] = p;
}
const icon = path.join(out, 'icon.png');

// sharp writes no timestamps; strip metadata so the bytes depend on pixels only.
const webp = (img, file, width) =>
  img.resize({ width, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(path.join(out, file));

// ---------- page screenshots and poster ----------
for (const l of LANGS) for (const n of Object.keys(NAMES)) await webp(sharp(SRC[`${n}-${l}`]), `shot-${n}-${l}.webp`, 600);
for (const l of LANGS) await webp(sharp(SRC[`draw-${l}`]), `poster-${l}.webp`, 780);
const master = path.join(game, 'assets', 'icon.png');
await sharp(master).resize(512, 512).png({ compressionLevel: 9 }).toFile(icon);
await sharp(master).resize(180, 180).png({ compressionLevel: 9 }).toFile(path.join(out, 'icon-180.png'));

// ---------- OG cards ----------
const W = 1200, H = 630;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function roundedShot(file, width, radius) {
  const meta = await sharp(file).metadata();
  const height = Math.round((meta.height * width) / meta.width);
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" ry="${radius}"/></svg>`);
  const buf = await sharp(file).resize({ width, height }).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  return { buf, width, height };
}

async function og(lang, copy) {
  const a = await roundedShot(SRC[`draw-${lang}`], 236, 26);
  const b = await roundedShot(SRC[`home-${lang}`], 236, 26);
  const ic = await roundedShot(icon, 132, 30);
  const ax = 676, ay = 74, bx = 930, by = 40;
  const shadow = (x, y, w, h) =>
    `<rect x="${x}" y="${y + 14}" width="${w}" height="${h}" rx="26" fill="#2D2A22" opacity="0.16" filter="url(#blur)"/>`;
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter></defs>
  <rect width="${W}" height="${H}" fill="#FBF6E6"/>
  <circle cx="1020" cy="560" r="300" fill="#D6EAD9"/>
  ${shadow(ax, ay, a.width, a.height)}${shadow(bx, by, b.width, b.height)}
  <text x="72" y="318" font-family="New York, Georgia, serif" font-weight="800" font-size="88" fill="#2D2A22">Skyflock</text>
  <text x="74" y="382" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" font-size="44" fill="#1C8549">${esc(copy.tagline)}</text>
  <text x="74" y="448" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="500" font-size="28" fill="#5F5844">${esc(copy.line1)}</text>
  <text x="74" y="488" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="500" font-size="28" fill="#5F5844">${esc(copy.line2)}</text>
  <text x="74" y="574" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" font-size="24" fill="#2D2A22">omeryasironal.com/skyflock</text>
</svg>`;
  await sharp(Buffer.from(svg))
    .composite([
      { input: ic.buf, left: 72, top: 92 },
      { input: a.buf, left: ax, top: ay },
      { input: b.buf, left: bx, top: by },
    ])
    .png({ compressionLevel: 9 })
    .toFile(path.join(out, `og-${lang}.png`));
}

await og('en', {
  tagline: 'Cozy bird match puzzle',
  line1: 'Draw a line, let go, and the',
  line2: 'flock flies where you point.',
});
await og('tr', {
  tagline: 'Rahatlatıcı kuş oyunu',
  line1: 'Çiz, bırak, sürü',
  line2: 'gösterdiğin yöne uçsun.',
});
console.log('skyflock media written to', path.relative(root, out));
