import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// Standalone bilingual product pages outside the /en/ mirror: the sitemap i18n option only pairs
// "/x" with "/en/x", so these EN/TR pairs get their hreflang links here (EN is x-default).
const SITE = 'https://omeryasironal.com';
const PRODUCT_PAIRS = [
  { en: `${SITE}/slip-arrows/`, tr: `${SITE}/slip-arrows/tr/` },
  { en: `${SITE}/grow-io/`, tr: `${SITE}/grow-io/tr/` },
];

export default defineConfig({
  // updated when domain attaches
  site: 'https://omeryasironal.com',

  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: { prefixDefaultLocale: false },
  },

  // One cached stylesheet shared by every page (inlining it cost ~80 KB per page).
  build: { inlineStylesheets: 'auto' },

  vite: { plugins: [tailwindcss()] },
  integrations: [
    sitemap({
      // The /cv-print/* pages are noindex PDF render sources, not public pages.
      filter: (page) => !page.includes('/cv-print/'),
      // Build date as lastmod so crawlers re-check pages after each deploy.
      lastmod: new Date(),
      // Emit <xhtml:link rel="alternate" hreflang> pairs for the TR/EN mirror.
      i18n: {
        defaultLocale: 'tr',
        locales: { tr: 'tr', en: 'en' },
      },
      serialize(item) {
        const pair = PRODUCT_PAIRS.find((p) => p.en === item.url || p.tr === item.url);
        if (pair) {
          item.links = [
            { url: pair.en, lang: 'en' },
            { url: pair.tr, lang: 'tr' },
            { url: pair.en, lang: 'x-default' },
          ];
        }
        return item;
      },
    }),
  ],
});