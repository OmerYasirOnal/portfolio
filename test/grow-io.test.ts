import { describe, it, expect } from 'vitest';
import * as gi from '../src/data/grow-io';
import { games } from '../src/data/games';

const allText = (lang: gi.GiLang) =>
  [
    gi.meta.title[lang], gi.meta.description[lang], gi.meta.ogAlt[lang], gi.badge[lang], gi.definition[lang], gi.different[lang],
    ...gi.howTo.map((s) => s[lang]), ...gi.features.flatMap((f) => [f.h[lang], f.p[lang]]),
    ...gi.facts(lang).flatMap((f) => [f.k, f.v]), ...gi.faq(lang).flatMap((f) => [f.q, f.a]),
    ...gi.SHOTS.map((s) => s.alt[lang]),
  ].join('\n');
const both = ['en', 'tr'] as const;

describe('grow.io facts', () => {
  it('lists the 12 in-game languages in game order', () => {
    expect(gi.LANGUAGES.map((l) => l.code)).toEqual(['en', 'tr', 'es', 'pt', 'fr', 'de', 'it', 'ja', 'ko', 'zh-Hant', 'ru', 'id']);
  });
  it('keeps titles and descriptions within search snippet limits', () => {
    for (const lang of both) {
      expect(gi.meta.title[lang].length).toBeGreaterThanOrEqual(30);
      expect(gi.meta.title[lang].length).toBeLessThanOrEqual(60);
      expect(gi.meta.description[lang].length).toBeGreaterThanOrEqual(70);
      expect(gi.meta.description[lang].length).toBeLessThanOrEqual(160);
    }
  });
  it('has the same FAQ and fact count in both languages, 6+ questions', () => {
    expect(gi.faq('en').length).toBe(gi.faq('tr').length);
    expect(gi.facts('en').length).toBe(gi.facts('tr').length);
    expect(gi.faq('en').length).toBeGreaterThanOrEqual(6);
  });
  it('never uses em dashes, "best" claims, an ad-free claim or false game claims', () => {
    for (const lang of both) {
      const t = allText(lang);
      expect(t).not.toMatch(/[\u2014\u2013]/); // no em or en dashes
      expect(t).not.toMatch(/\bbest\b(?! scores)/i);
      expect(t).not.toMatch(/ad-free|no ads|reklamsız/i);
      expect(t).not.toMatch(/ghost|hayalet/i); // there is no ghost power-up
      expect(t).not.toMatch(/Google Play'de (mevcut|indir)|on Google Play now|available on Google Play/i);
      expect(t).not.toMatch(/Game Center|online leaderboard is|çevrim içi skor tablosu var/i);
      // the app sends analytics and loads ads when online: "no network calls" would be false
      expect(t).not.toMatch(/no network calls|ağ bağlantısı kurmaz/i);
      expect(gi.faq(lang).map((f) => f.a).join(' ')).toMatch(/Google Analytics for Firebase/);
    }
    expect(gi.facts('en').find((f) => f.k === 'Ads')?.v).toMatch(/No banner/);
  });
  it('does not claim 1.6 features before 1.6 is live', () => {
    if (!gi.V16_LIVE) {
      for (const lang of both) expect(allText(lang)).not.toMatch(/boost button|hız düğmesi|bigger arena|daha büyük arena/i);
    }
  });
  it('feeds llms with both language URLs and the quotable facts', () => {
    const g = games.find((x) => x.url === 'https://omeryasironal.com/grow-io/');
    expect(g?.line).toContain('https://omeryasironal.com/grow-io/tr/');
    const full = (g?.facts ?? []).join('\n');
    for (const k of [/Price: free/, /Ads: yes/, /Age rating: 4\+/, /Languages: 12/, /Offline/]) expect(full).toMatch(k);
  });
});
