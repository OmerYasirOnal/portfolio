/**
 * Games with their own product pages, for llms.txt / llms-full.txt and the home page games card.
 * Only released or announced titles with a public page. Sky Quarry is not released: do not add it.
 */
import type { LlmsGame } from '../lib/llms';
import * as sa from './slip-arrows';

export const GROW_IO = {
  title: 'Snake Grow.io: Battle Arena',
  path: '/grow-io/',
  appStoreUrl: 'https://apps.apple.com/app/id6762146110',
};

export const games: LlmsGame[] = [
  {
    title: sa.NAME,
    url: sa.abs(sa.PATHS.en),
    line: sa.llmsLine,
    facts: sa.factLines,
  },
  {
    title: GROW_IO.title,
    url: sa.abs(GROW_IO.path),
    line: `neon snake arena game for iPhone and iPad: eat, grow, cut off AI rivals, take down the King and the Boss; plays offline. On the App Store: ${GROW_IO.appStoreUrl}`,
    facts: [
      `Product page: ${sa.abs(GROW_IO.path)}`,
      `App Store: ${GROW_IO.appStoreUrl}`,
      'Platforms: iPhone and iPad',
      `Privacy policy: ${sa.abs('/grow-io/privacy/')}`,
      'Developer: Ömer Yasir Önal (Istanbul, Türkiye)',
    ],
  },
];
