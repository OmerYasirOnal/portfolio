/**
 * Games with their own product pages, for llms.txt / llms-full.txt and the home page games card.
 * Only released or announced titles with a public page. Sky Quarry is not released: do not add it.
 */
import type { LlmsGame } from '../lib/llms';
import * as sa from './slip-arrows';
import * as gi from './grow-io';

export const GROW_IO = {
  title: gi.NAME,
  path: gi.PATHS.en,
  paths: gi.PATHS,
  appStoreUrl: gi.APP_STORE_URL,
};

export const games: LlmsGame[] = [
  {
    title: sa.NAME,
    url: sa.abs(sa.PATHS.en),
    line: sa.llmsLine,
    facts: sa.factLines,
  },
  {
    title: gi.NAME,
    url: gi.abs(gi.PATHS.en),
    line: gi.llmsLine,
    facts: gi.factLines,
  },
];
