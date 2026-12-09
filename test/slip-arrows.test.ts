import { describe, it, expect } from 'vitest';
import * as sa from '../src/data/slip-arrows';
import { games } from '../src/data/games';

const allText = (lang: sa.SaLang) =>
  [
    sa.meta.title[lang], sa.meta.description[lang], sa.definition[lang], sa.availability[lang],
    sa.webBuildNote?.[lang] ?? '',
    ...sa.howTo.map((s) => s[lang]), ...sa.features.flatMap((f) => [f.h[lang], f.p[lang]]),
    ...sa.different.map((d) => d[lang]), ...sa.faq(lang).flatMap((f) => [f.q, f.a]),
  ].join('\n');

describe('slip arrows facts', () => {
  it('lists the 12 in-game languages', () => {
    expect(sa.LANGUAGES.map((l) => l.code)).toEqual(['en', 'tr', 'es', 'pt-BR', 'fr', 'de', 'it', 'ja', 'ko', 'zh-Hant', 'ru', 'id']);
  });
  it('keeps titles and descriptions within search snippet limits', () => {
    for (const lang of ['en', 'tr'] as const) {
      expect(sa.meta.title[lang].length).toBeLessThanOrEqual(60);
      expect(sa.meta.description[lang].length).toBeLessThanOrEqual(155);
    }
  });
  it('has the same number of FAQ entries in both languages', () => {
    expect(sa.faq('en').length).toBe(sa.faq('tr').length);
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
    if (!sa.APP_STORE_LIVE) {
      for (const lang of ['en', 'tr'] as const) {
        expect(allText(lang)).not.toMatch(/available on the App Store|Download on the App Store|App Store'dan indir/);
      }
      expect(sa.llmsLine).toContain('coming soon');
    }
  });
  it('mentions the earlier web build until the v1.1 copy is synced', () => {
    if (!sa.WEB_BUILD_FULL) expect(sa.webBuildNote?.en).toMatch(/earlier build/);
  });
  it('feeds llms with Slip Arrows and Grow.io but not Sky Quarry', () => {
    expect(games.map((g) => g.url)).toEqual(['https://omeryasironal.com/slip-arrows/', 'https://omeryasironal.com/grow-io/']);
    expect(JSON.stringify(games)).not.toMatch(/sky.?quarry/i);
    expect(games[0].facts).toContain('Support: onalomer44@gmail.com');
  });
});
