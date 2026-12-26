import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const raw = readFileSync(new URL('../vercel.json', import.meta.url), 'utf8');
const config = JSON.parse(raw);
type HeaderRule = { source: string; headers: { key: string; value: string }[] };
const rules: HeaderRule[] = config.headers;
const ALL = '/((?!skyflock/play/).*)';
const PLAY = '/skyflock/play/(.*)';

describe('vercel.json', () => {
  it('contains only redirects and headers (no functions/rewrites)', () => {
    const keys = Object.keys(config).filter((k) => k !== '$schema');
    expect(keys).toEqual(['redirects', 'headers']);
  });

  it('301-redirects retired URLs (old /packages and the former /tr/ prefix)', () => {
    type Redirect = { source: string; destination: string; statusCode: number };
    const redirects: Redirect[] = config.redirects;
    const to = (src: string) => redirects.find((r) => r.source === src);
    expect(to('/packages/')?.destination).toBe('/services/');
    expect(to('/en/packages/')?.destination).toBe('/en/services/');
    expect(to('/tr/:path*')?.destination).toBe('/:path*');
    // The game was announced as Slip Arrows; its privacy URL is registered in AdMob.
    // Vercel does not match a trailing slash with ':path*', and every page URL here ends
    // with one, so each old page needs its own literal rule.
    for (const [from, dest] of [
      ['/slip-arrows/', '/skyflock/'],
      ['/slip-arrows/tr/', '/skyflock/tr/'],
      ['/slip-arrows/privacy/', '/skyflock/privacy/'],
      ['/slip-arrows/play/', '/skyflock/play/'],
      ['/projects/slip-arrows/', '/projects/skyflock/'],
      ['/en/projects/slip-arrows/', '/en/projects/skyflock/'],
    ]) expect(to(from)?.destination, from).toBe(dest);
    for (const r of redirects) expect(r.statusCode).toBe(301);
  });

  it('applies the full security header set to every route', () => {
    // Every route except the embeddable Skyflock sample (see the next test).
    const all = rules.find((r) => r.source === ALL);
    expect(all).toBeDefined();
    const byKey = Object.fromEntries(all!.headers.map((h) => [h.key, h.value]));
    expect(byKey['X-Content-Type-Options']).toBe('nosniff');
    expect(byKey['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
    expect(byKey['X-Frame-Options']).toBe('DENY');
    expect(byKey['Content-Security-Policy']).toBe("frame-ancestors 'none'");
    expect(byKey['Permissions-Policy']).toBe('camera=(), microphone=(), geolocation=()');
  });

  it('lets only the site itself frame the Skyflock sample (/skyflock/ embeds it)', () => {
    const play = rules.find((r) => r.source === PLAY);
    expect(play).toBeDefined();
    const byKey = Object.fromEntries(play!.headers.map((h) => [h.key, h.value]));
    expect(byKey['X-Frame-Options']).toBe('SAMEORIGIN');
    expect(byKey['Content-Security-Policy']).toBe("frame-ancestors 'self'");
    expect(byKey['X-Content-Type-Options']).toBe('nosniff');
    expect(byKey['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
    expect(byKey['Permissions-Policy']).toBe('camera=(), microphone=(), geolocation=()');
    // The catch-all must skip exactly this path, or both frame policies would be sent.
    const all = new RegExp('^' + ALL.replace('/(', '/(?:') + '$');
    expect(all.test('/skyflock/play/')).toBe(false);
    expect(all.test('/skyflock/')).toBe(true);
    expect(all.test('/')).toBe(true);
  });

  it('gives OG images and CV PDFs a one-hour browser cache (not the /cv/ HTML page)', () => {
    for (const source of ['/og/(.*)', '/cv/(.*\\.pdf)']) {
      const rule = rules.find((r) => r.source === source);
      expect(rule, source).toBeDefined();
      const cache = rule!.headers.find((h) => h.key === 'Cache-Control');
      expect(cache?.value).toBe('public, max-age=3600');
    }
    expect(rules.some((r) => r.source === '/cv/(.*)')).toBe(false);
  });

  it('does not duplicate platform behavior (no HSTS, no /_astro override)', () => {
    const allHeaderKeys = rules.flatMap((r) => r.headers.map((h) => h.key.toLowerCase()));
    expect(allHeaderKeys).not.toContain('strict-transport-security');
    expect(rules.some((r) => r.source.includes('_astro'))).toBe(false);
  });

  it('keeps each rule exactly as specified (no stray headers)', () => {
    expect(rules).toHaveLength(4);
    expect(rules.find((r) => r.source === ALL)!.headers).toHaveLength(5);
    expect(rules.find((r) => r.source === PLAY)!.headers).toHaveLength(5);
    expect(rules.find((r) => r.source === '/og/(.*)')!.headers).toHaveLength(1);
    expect(rules.find((r) => r.source === '/cv/(.*\\.pdf)')!.headers).toHaveLength(1);
  });
});
