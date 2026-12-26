import { describe, it, expect } from 'vitest';
import * as sf from '../src/data/skyflock';
import { games } from '../src/data/games';

const allText = (lang: sf.SfLang) =>
  [
    sf.meta.title[lang], sf.meta.description[lang], sf.definition[lang], sf.availability[lang],
    sf.webNote[lang],
    ...sf.howTo.map((s) => s[lang]), ...sf.features.flatMap((f) => [f.h[lang], f.p[lang]]),
    ...sf.different.map((d) => d[lang]), ...sf.faq(lang).flatMap((f) => [f.q, f.a]),
  ].join('\n');

describe('skyflock facts', () => {
  it('lists the 12 in-game languages', () => {
    expect(sf.LANGUAGES.map((l) => l.code)).toEqual(['en', 'tr', 'es', 'pt-BR', 'fr', 'de', 'it', 'ja', 'ko', 'zh-Hant', 'ru', 'id']);
  });
  it('keeps titles and descriptions within search snippet limits', () => {
    for (const lang of ['en', 'tr'] as const) {
      expect(sf.meta.title[lang].length).toBeLessThanOrEqual(60);
      expect(sf.meta.description[lang].length).toBeLessThanOrEqual(155);
    }
  });
  it('has the same number of FAQ entries in both languages', () => {
    expect(sf.faq('en').length).toBe(sf.faq('tr').length);
  });
  it('never uses em dashes, "best" claims or an ad-free claim for the app', () => {
    for (const lang of ['en', 'tr'] as const) {
      const t = allText(lang);
      expect(t).not.toMatch(/—/);
      expect(t).not.toMatch(/\bbest\b/i);
      expect(t).not.toMatch(/[Ѐ-ӿ]/);
    }
    expect(allText('en')).toContain('free to play with ads');
  });
  it('does not claim App Store availability before approval', () => {
    if (!sf.APP_STORE_LIVE) {
      for (const lang of ['en', 'tr'] as const) {
        expect(allText(lang)).not.toMatch(/available on the App Store|Download on the App Store|App Store'dan indir/);
      }
      expect(sf.llmsLine).toContain('coming soon');
    }
  });
  it('says the browser version is a sample', () => {
    expect(sf.webNote.en).toMatch(/sample/);
    expect(sf.webNote.tr).toMatch(/örnek/);
  });
  it('feeds llms with Skyflock and Grow.io but not Sky Quarry', () => {
    expect(games.map((g) => g.url)).toEqual(['https://omeryasironal.com/skyflock/', 'https://omeryasironal.com/grow-io/']);
    expect(JSON.stringify(games)).not.toMatch(/sky.?quarry/i);
    expect(games[0].facts).toContain('Support: onalomer44@gmail.com');
  });
});
