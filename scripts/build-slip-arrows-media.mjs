/**
 * Builds the Slip Arrows product-page media from real game captures (deterministic: same inputs,
 * same sharp version, same bytes). Run from the repo root:
 *   node scripts/build-slip-arrows-media.mjs [path/to/slip-arrows]
 * Default game repo: ../slip-arrows. Inputs are the game's own Playwright captures (shots/) and
 * public/slip-arrows/icon.png. Outputs (committed) in public/slip-arrows/:
 *   og-en.png, og-tr.png   1200x630 share cards (icon, name, tagline, two board captures)
 *   poster.webp            click-to-play poster for the embedded web version
 *   shot-*.webp            page screenshots (600 px wide)
 * Re-run after the game's look changes and commit the outputs.
 */
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const game = path.resolve(process.argv[2] ?? path.join(root, '..', 'slip-arrows'));
const out = path.join(root, 'public', 'slip-arrows');
mkdirSync(out, { recursive: true });

const SRC = {
  ring: 'shots/newplayer/L17-ring.png', // level 17, hearts, coins, time ring
  heart: 'shots/feel-board.png', // level 34, shaped board
  locks: 'shots/input-tut-l18-locks.png', // level 18 locks and keys card
  run: 'shots/newplayer/42-run1-play.png', // Arrow Run
  shop: 'shots/newplayer/30-shop.png', // Shop
};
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
await webp(sharp(SRC.locks), 'shot-locks.webp', 600);
await webp(sharp(SRC.ring), 'shot-ring.webp', 600);
await webp(sharp(SRC.run), 'shot-run.webp', 600);
await webp(sharp(SRC.shop), 'shot-shop.webp', 600);
await webp(sharp(SRC.ring), 'poster.webp', 780);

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
  const a = await roundedShot(SRC.ring, 236, 26);
  const b = await roundedShot(SRC.heart, 236, 26);
  const ic = await roundedShot(icon, 132, 30);
  const ax = 676, ay = 74, bx = 930, by = 40;
  const shadow = (x, y, w, h) =>
    `<rect x="${x}" y="${y + 14}" width="${w}" height="${h}" rx="26" fill="#3B3355" opacity="0.16" filter="url(#blur)"/>`;
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter></defs>
  <rect width="${W}" height="${H}" fill="#FFF6EA"/>
  <circle cx="1020" cy="560" r="300" fill="#FFE3D6"/>
  ${shadow(ax, ay, a.width, a.height)}${shadow(bx, by, b.width, b.height)}
  <text x="72" y="318" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="800" font-size="82" fill="#3B3355">Slip Arrows</text>
  <text x="74" y="382" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" font-size="44" fill="#D9573A">${esc(copy.tagline)}</text>
  <text x="74" y="448" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="500" font-size="28" fill="#6E6688">${esc(copy.line1)}</text>
  <text x="74" y="488" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="500" font-size="28" fill="#6E6688">${esc(copy.line2)}</text>
  <text x="74" y="574" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-weight="700" font-size="24" fill="#3B3355">omeryasironal.com/slip-arrows</text>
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
  tagline: 'Arrow escape puzzle',
  line1: 'Slide every arrow off the board',
  line2: 'in the right order. Free.',
});
await og('tr', {
  tagline: 'Ok kaçış bulmacası',
  line1: 'Okları doğru sırayla',
  line2: 'tahtadan çıkar. Ücretsiz.',
});
console.log('slip-arrows media written to', path.relative(root, out));
