/**
 * Pings IndexNow (Bing, Yandex, Seznam, Naver; Bing also feeds ChatGPT search
 * and Copilot). Run after a deploy, either with the changed URLs (paths or absolute):
 *   node scripts/indexnow.mjs /slip-arrows/ /slip-arrows/tr/ /llms.txt /llms-full.txt
 * or with no arguments to send every URL in the live sitemap:
 *   node scripts/indexnow.mjs
 * Google does not use IndexNow: resubmit the sitemap in Search Console instead.
 * The key file is public/5514dd2933594bf7b667ab00e2ae7705.txt (served at the site root).
 */
const SITE = 'https://omeryasironal.com';
const KEY = '5514dd2933594bf7b667ab00e2ae7705';

const xml = async (url) => (await fetch(url)).text();
const locs = (s) => [...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const args = process.argv.slice(2);
let urls;
if (args.length) {
  urls = args.map((a) => new URL(a, SITE).toString());
  const bad = urls.filter((u) => new URL(u).host !== new URL(SITE).host);
  if (bad.length) throw new Error(`not on ${SITE}: ${bad.join(', ')}`);
} else {
  const index = await xml(`${SITE}/sitemap-index.xml`);
  urls = (await Promise.all(locs(index).map(async (m) => locs(await xml(m))))).flat();
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs -> HTTP ${res.status}`);
