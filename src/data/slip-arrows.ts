/**
 * Slip Arrows: single source of truth for the product pages (/slip-arrows/ EN, /slip-arrows/tr/ TR),
 * their JSON-LD, the llms.txt / llms-full.txt game entries and the home page games card.
 *
 * Facts come from the game repo (slip-arrows/CLAUDE.md, game/core.js, src/adPolicy.ts). Keep them true:
 * - Flip APP_STORE_LIVE to true only after App Review approves the app (adds the Download button,
 *   installUrl, sameAs, offers.availability and the "on the App Store" wording).
 * - Flip WEB_BUILD_FULL to true in the same commit that syncs the v1.1 web build into
 *   public/slip-arrows/play/ (node scripts/sync-slip-arrows.mjs). Until then the page says the
 *   browser version is an earlier build (tap only, English and Turkish, no locks, coins or Arrow Run).
 * No "best" claims, no ratings, never market the iPhone app as ad-free.
 */
export type SaLang = 'en' | 'tr';
type T = Record<SaLang, string>;

export const APP_STORE_ID = '6843277882';
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const APP_STORE_LIVE = false;
export const WEB_BUILD_FULL = false;
export const SUPPORT_EMAIL = 'onalomer44@gmail.com';
export const DATE_MODIFIED = '2026-12-09';

export const SITE = 'https://omeryasironal.com';
export const PATHS: Record<SaLang, string> = { en: '/slip-arrows/', tr: '/slip-arrows/tr/' };
export const PRIVACY_PATH = '/slip-arrows/privacy/';
export const PLAY_PATH = '/slip-arrows/play/';
/** Case study ("how it was built") on the portfolio, per language. */
export const PROJECT_PATHS: Record<SaLang, string> = { en: '/en/projects/slip-arrows/', tr: '/projects/slip-arrows/' };
export const PROJECTS_INDEX: Record<SaLang, string> = { en: '/en/projects/', tr: '/projects/' };

export const NAME = 'Slip Arrows: Arrow Puzzle';
export const ALT_NAMES = ['Slip Arrows', 'Slip Arrows: Ok Bulmaca'];

/** The 12 in-game languages (BCP 47) and their English / Turkish names, in the game's order. */
export const LANGUAGES: { code: string; en: string; tr: string }[] = [
  { code: 'en', en: 'English', tr: 'İngilizce' },
  { code: 'tr', en: 'Turkish', tr: 'Türkçe' },
  { code: 'es', en: 'Spanish', tr: 'İspanyolca' },
  { code: 'pt-BR', en: 'Portuguese (Brazil)', tr: 'Portekizce (Brezilya)' },
  { code: 'fr', en: 'French', tr: 'Fransızca' },
  { code: 'de', en: 'German', tr: 'Almanca' },
  { code: 'it', en: 'Italian', tr: 'İtalyanca' },
  { code: 'ja', en: 'Japanese', tr: 'Japonca' },
  { code: 'ko', en: 'Korean', tr: 'Korece' },
  { code: 'zh-Hant', en: 'Traditional Chinese', tr: 'Geleneksel Çince' },
  { code: 'ru', en: 'Russian', tr: 'Rusça' },
  { code: 'id', en: 'Indonesian', tr: 'Endonezce' },
];

const listJoin = (items: string[], and: string) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${and} ${items[items.length - 1]}`;
export const languageList = (lang: SaLang) =>
  listJoin(LANGUAGES.map((l) => l[lang]), lang === 'en' ? 'and' : 've');

export const abs = (p: string) => new URL(p, SITE).toString();

/** Screenshots (built by scripts/build-slip-arrows-media.mjs from the game's own captures). */
export const SHOTS: { src: string; w: number; h: number; alt: T }[] = [
  {
    src: '/slip-arrows/shot-locks.webp', w: 600, h: 1067,
    alt: { en: 'Slip Arrows level 18 with a locked arrow and its key arrow', tr: 'Kilitli bir ok ve anahtar okunun olduğu Slip Arrows 18. seviye' },
  },
  {
    src: '/slip-arrows/shot-ring.webp', w: 600, h: 1298,
    alt: { en: 'Slip Arrows level 17 board with hearts, coins and stones', tr: 'Canlar, altınlar ve taşlarla Slip Arrows 17. seviye tahtası' },
  },
  {
    src: '/slip-arrows/shot-run.webp', w: 600, h: 1298,
    alt: { en: 'Arrow Run, the three-lane runner in Slip Arrows', tr: "Slip Arrows'taki üç şeritli koşu: Ok Koşusu" },
  },
  {
    src: '/slip-arrows/shot-shop.webp', w: 600, h: 1298,
    alt: { en: 'Slip Arrows Shop with arrow skins at fixed coin prices', tr: 'Sabit altın fiyatlı ok görünümleriyle Slip Arrows Dükkânı' },
  },
];
export const POSTER = { src: '/slip-arrows/poster.webp', w: 780, h: 1688 };
export const OG = { en: '/slip-arrows/og-en.png', tr: '/slip-arrows/og-tr.png', w: 1200, h: 630 };
export const ICON = '/slip-arrows/icon.png';

export const meta = {
  title: {
    en: 'Slip Arrows: Free Arrow Escape Puzzle for Web and iPhone',
    tr: "Slip Arrows: Ücretsiz Ok Bulmacası, Web ve iPhone İçin",
  } as T,
  description: (APP_STORE_LIVE
    ? {
        en: 'Free arrow escape puzzle: tap or swipe arrows off the board, open locks with keys, solve a daily puzzle. Play in your browser or on iPhone.',
        tr: 'Ücretsiz ok bulmacası: okları dokunarak ya da kaydırarak tahtadan çıkar, kilitleri anahtarla aç, her gün yeni bulmacayı çöz. Tarayıcıda veya iPhone’da oyna.',
      }
    : {
        en: 'Free arrow escape puzzle: slide arrows off the board in the right order and solve a new daily puzzle. Play in your browser now; iPhone app coming soon.',
        tr: 'Ücretsiz ok bulmacası: okları doğru sırayla tahtadan çıkar, her gün yeni bulmacayı çöz. Şimdi tarayıcıda oyna; iPhone uygulaması yakında.',
      }) as T,
  ogTitle: { en: 'Slip Arrows: Arrow Escape Puzzle', tr: 'Slip Arrows: Ok Kaçış Bulmacası' } as T,
  ogAlt: {
    en: 'Slip Arrows app icon and two puzzle boards full of colored arrows',
    tr: 'Slip Arrows uygulama ikonu ve renkli oklarla dolu iki bulmaca tahtası',
  } as T,
  keywords: {
    en: 'arrow puzzle, arrow escape puzzle, arrows puzzle game, daily puzzle, logic puzzle, offline puzzle',
    tr: 'ok bulmaca, ok bulmacası, ok oyunu, internetsiz ok bulmaca, ok kaçış bulmacası, günlük bulmaca',
  } as T,
};

/** The answer-first definition shown right under the H1 (and used by llms.txt). */
export const definition: T = {
  en: 'Slip Arrows is a free arrow escape puzzle for iPhone and the web. Tap or swipe an arrow and it slides off the board the way it points; if another arrow is in the way it bumps back. Find the order that clears every arrow.',
  tr: 'Slip Arrows, iPhone ve web için ücretsiz bir ok kaçış bulmacası. Bir oka dokun ya da kaydır, gösterdiği yöne kayıp tahtadan çıksın; önünde başka ok varsa çarpıp geri döner. Bütün okları çıkaran sırayı bul.',
};

export const availability: T = APP_STORE_LIVE
  ? {
      en: 'Free on iPhone and free to play here in your browser. No sign-up.',
      tr: "iPhone'da ücretsiz, burada tarayıcında da ücretsiz oyna. Kayıt gerekmez.",
    }
  : {
      en: 'Free to play here in your browser now. The iPhone app is coming soon to the App Store. No sign-up.',
      tr: "Şimdi burada tarayıcında ücretsiz oyna. iPhone uygulaması yakında App Store'da. Kayıt gerekmez.",
    };

/** Shown next to the embedded game while the web copy is still the earlier build. */
export const webBuildNote: T | null = WEB_BUILD_FULL
  ? null
  : {
      en: 'The browser version is an earlier build of the game: tap controls, English and Turkish, the core puzzle, the Daily Puzzle and Calm mode. Swipe, locks and keys, coins, the Shop and Arrow Run are in the iPhone app.',
      tr: 'Tarayıcı sürümü oyunun daha eski bir yapısı: dokunarak oynanır, İngilizce ve Türkçe, temel bulmaca, Günün Bulmacası ve Sakin mod var. Kaydırma, kilitler ve anahtarlar, altınlar, Dükkân ve Ok Koşusu iPhone uygulamasında.',
    };

export const howTo: { en: string; tr: string }[] = [
  {
    en: 'Tap or swipe an arrow. It leaves the board only if its path to the edge is clear.',
    tr: 'Bir oka dokun ya da kaydır. Ok ancak kenara giden yolu açıksa tahtadan çıkar.',
  },
  {
    en: 'Clear the free arrows first; each one that leaves opens the way for others.',
    tr: 'Önce yolu açık okları çıkar; çıkan her ok başkalarına yol açar.',
  },
  {
    en: 'Avoid bumps: you have 3 hearts per level, or turn on Calm mode to play with no hearts.',
    tr: 'Çarpmalardan kaçın: her seviyede 3 canın var ya da can olmadan oynamak için Sakin modu aç.',
  },
  {
    en: 'A locked arrow opens when its key arrow has left the board.',
    tr: 'Kilitli ok, anahtar oku tahtadan çıkınca açılır.',
  },
  {
    en: 'Finish with at most one bump and inside the time ring for the 3rd star.',
    tr: '3. yıldız için en fazla bir çarpmayla ve süre halkası dolmadan bitir.',
  },
  {
    en: 'Stuck? A hint shows an arrow that can leave right now.',
    tr: 'Takıldın mı? İpucu, şu an çıkabilecek bir oku gösterir.',
  },
];

export const features: { h: T; p: T }[] = [
  {
    h: { en: 'Hundreds of levels', tr: 'Yüzlerce seviye' },
    p: { en: 'Five world themes, boards from 4x5 to 10x15, with board shapes and stones.', tr: "Beş temalı dünya, 4x5'ten 10x15'e tahtalar, şekilli tahtalar ve taşlar." },
  },
  {
    h: { en: 'Always solvable', tr: 'Çözümü garanti' },
    p: { en: 'Boards are built so a valid order always exists, and a solver checks every board.', tr: 'Tahtalar her zaman geçerli bir sıra olacak şekilde kurulur ve her tahtayı bir çözücü denetler.' },
  },
  {
    h: { en: 'A new board every attempt', tr: 'Her denemede yeni tahta' },
    p: { en: 'Each try draws a fresh board at the same difficulty, so you solve instead of memorizing.', tr: 'Her deneme aynı zorlukta yeni bir tahta getirir; ezberlemek yerine çözersin.' },
  },
  {
    h: { en: 'Daily Puzzle', tr: 'Günün Bulmacası' },
    p: { en: 'One new puzzle every day, the same for everyone. Keep your streak going.', tr: 'Her gün herkes için aynı yeni bir bulmaca. Serini sürdür.' },
  },
  {
    h: { en: 'Locks and keys', tr: 'Kilitler ve anahtarlar' },
    p: { en: 'From level 18, a locked arrow waits for its key arrow, so the order really matters.', tr: '18. seviyeden itibaren kilitli ok anahtar okunu bekler; sıra gerçekten önemli.' },
  },
  {
    h: { en: 'Stars and a time ring', tr: 'Yıldızlar ve süre halkası' },
    p: { en: 'The ring adapts to your own pace. It is never a countdown.', tr: 'Halka senin tempona uyar. Asla geri sayım değildir.' },
  },
  {
    h: { en: 'Calm mode', tr: 'Sakin mod' },
    p: { en: 'No hearts and no time, play at your own pace.', tr: 'Can yok, süre yok; kendi hızında oyna.' },
  },
  {
    h: { en: 'Arrow Run', tr: 'Ok Koşusu' },
    p: { en: 'A three-lane arrow runner that unlocks at level 10. Swipe to switch lanes, jump and duck.', tr: '10. seviyede açılan üç şeritli ok koşusu. Şerit değiştirmek, zıplamak ve eğilmek için kaydır.' },
  },
  {
    h: { en: 'Coins and the Shop', tr: 'Altınlar ve Dükkân' },
    p: { en: 'Earn coins by playing and spend them on arrow skins, trails and board finishes.', tr: 'Oynayarak altın kazan; ok görünümlerine, izlere ve tahta kaplamalarına harca.' },
  },
  {
    h: { en: 'Chests with fixed contents', tr: 'İçeriği sabit sandıklar' },
    p: { en: 'Every chest shows what is inside before you open it. Nothing is left to chance.', tr: 'Her sandık açmadan önce içinde ne olduğunu gösterir. Hiçbir şey şansa kalmaz.' },
  },
  {
    h: { en: 'Hints', tr: 'İpuçları' },
    p: { en: 'A hint shows an arrow that can leave right now.', tr: 'İpucu, şu an çıkabilecek bir oku gösterir.' },
  },
  {
    h: { en: '12 languages, offline', tr: '12 dil, internetsiz' },
    p: { en: 'The iPhone app plays offline in 12 languages. No account needed.', tr: 'iPhone uygulaması 12 dilde internetsiz oynanır. Hesap gerekmez.' },
  },
];

/** Measurable differences (no "best" claims). */
export const different: T[] = [
  { en: 'No in-app purchases and no chance: coins come only from play, chests have fixed contents.', tr: 'Uygulama içi satın alma ve şans öğesi yok: altın yalnızca oynayarak gelir, sandıkların içeriği sabit.' },
  { en: 'No countdown: the 3rd-star time ring adapts to your own pace.', tr: 'Geri sayım yok: 3. yıldızın süre halkası senin tempona uyar.' },
  { en: 'A fresh board at the same difficulty on every attempt.', tr: 'Her denemede aynı zorlukta yeni bir tahta.' },
  { en: 'Locks and keys, plus Arrow Run, a three-lane runner between puzzles.', tr: 'Kilitler ve anahtarlar, bulmacaların arasında da üç şeritli Ok Koşusu.' },
  { en: '12 languages, plays offline, no account needed.', tr: '12 dil, internetsiz oynanır, hesap gerekmez.' },
];

export interface SaFaq { q: string; a: string }

/** Visible FAQ per language; FAQPage JSON-LD is built from exactly this list. */
export function faq(lang: SaLang): SaFaq[] {
  const en = lang === 'en';
  const langs = languageList(lang);
  const webLangs = WEB_BUILD_FULL
    ? ''
    : en
      ? ' The browser version is currently an earlier build in English and Turkish.'
      : ' Tarayıcı sürümü şimdilik İngilizce ve Türkçe olan daha eski bir yapı.';
  const runKeys = WEB_BUILD_FULL ? (en ? ' In the browser, the arrow keys work too.' : ' Tarayıcıda klavyenin ok tuşları da çalışır.') : '';
  const privacy = en
    ? 'See the privacy policy at omeryasironal.com/slip-arrows/privacy/. The iPhone app uses Google AdMob for ads and has no analytics SDK. The web version has no ads and no analytics; progress stays in your browser.'
    : 'Ayrıntılar omeryasironal.com/slip-arrows/privacy/ adresindeki gizlilik politikasında. iPhone uygulaması reklam için Google AdMob kullanır, analitik yazılımı yoktur. Web sürümünde reklam ve analitik yok; ilerleme tarayıcında kalır.';
  return en
    ? [
        { q: 'How do you play an arrow escape puzzle?', a: 'Tap or swipe an arrow and it slides in the direction it points. It leaves the board only if nothing blocks its path. If another arrow is in the way it bumps back and you lose a heart. Find the right order and clear every arrow.' },
        { q: 'Is Slip Arrows free?', a: 'Yes. The iPhone app is free to play with ads, and the web version is free with no ads. There are no in-app purchases.' },
        { q: 'Does Slip Arrows have ads?', a: 'The iPhone app shows ads between levels and after you leave an Arrow Run, never during a puzzle, and it has no banner ads. Rewarded ads (for a hint, to keep your progress, to double a level’s coins, or to keep running in Arrow Run) are always optional. The web version has no ads.' },
        { q: 'Are there in-app purchases?', a: 'No. Coins are earned only by playing and spent in the Shop on 6 arrow skins, 6 trails and 6 board finishes at fixed prices. Chests have fixed contents shown before you open them; there is no random reward.' },
        { q: 'Is every Slip Arrows level solvable?', a: 'Yes. Boards are generated so that a valid removal order always exists, and every board is checked by a solver before you play it.' },
        { q: 'Is it a new board every time?', a: 'Each attempt draws a fresh board at the same difficulty. The Daily Puzzle stays the same for everyone.' },
        { q: 'How do I get 3 stars?', a: '1 star for clearing the board, 2 with at most one bump, 3 with at most one bump and a finish inside the time ring. The ring adapts to your pace and is never a countdown. Calm mode ignores time.' },
        { q: 'What are locks and keys?', a: 'From level 18, a locked arrow cannot move until its key arrow has left the board. Tapping a locked arrow never costs a heart.' },
        { q: 'What is Arrow Run?', a: `A three-lane arrow runner that unlocks at level 10. Swipe left or right to change lanes or turn, up to jump and down to duck, and collect coins. You earn a ticket every 3 new levels (up to 3 at a time). Run stars also count toward opening new worlds.${runKeys}` },
        { q: 'Is there a daily arrow puzzle?', a: 'Yes. Every day there is one new Daily Puzzle, the same for everyone. Solve it to keep your streak and earn a reward.' },
        { q: 'Is there a mode without lives?', a: 'Yes. Turn on Calm mode in settings to play with no hearts at your own pace. Bumps still cost stars, and time does not count.' },
        { q: 'Can I play Slip Arrows offline or without an account?', a: 'Yes. No account is needed. The iPhone app plays offline; the web version keeps working after the page has loaded.' },
        { q: 'Which languages and devices does it support?', a: `The iPhone app is in 12 languages: ${langs}. The web version runs in a modern browser on phone or desktop.${webLangs}` },
        { q: 'How is my data used?', a: privacy },
      ]
    : [
        { q: 'Ok kaçış bulmacası nasıl oynanır?', a: 'Bir oka dokun ya da kaydır, gösterdiği yöne kaysın. Yolu açıksa tahtadan çıkar. Önünde başka bir ok varsa çarpıp geri döner ve bir can gider. Doğru sırayı bul, bütün okları çıkar.' },
        { q: 'Slip Arrows ücretsiz mi?', a: 'Evet. iPhone uygulaması reklamlı ve ücretsiz, web sürümü reklamsız ve ücretsiz. Uygulama içi satın alma yok.' },
        { q: "Slip Arrows'ta reklam var mı?", a: 'iPhone uygulaması reklamı seviyeler arasında ve Ok Koşusu’ndan çıkınca gösterir; bulmacanın ortasında asla göstermez, banner reklam da yoktur. Ödüllü reklamlar (ipucu için, ilerlemeni korumak için, seviyenin altınlarını ikiye katlamak için ya da Ok Koşusu’nda devam etmek için) her zaman isteğe bağlıdır. Web sürümünde reklam yok.' },
        { q: 'Uygulama içi satın alma var mı?', a: 'Hayır. Altın yalnızca oynayarak kazanılır ve Dükkân’da sabit fiyatlarla 6 ok görünümüne, 6 ize ve 6 tahta kaplamasına harcanır. Sandıkların içeriği sabittir ve açmadan önce gösterilir; rastgele ödül yoktur.' },
        { q: 'Her seviyenin çözümü var mı?', a: 'Evet. Tahtalar her zaman geçerli bir çıkarma sırası olacak şekilde üretilir ve her tahta oynamadan önce bir çözücüyle denetlenir.' },
        { q: 'Her seferinde yeni bir tahta mı geliyor?', a: 'Her deneme aynı zorlukta yeni bir tahta getirir. Günün Bulmacası herkes için aynı kalır.' },
        { q: '3 yıldız nasıl alınır?', a: 'Tahtayı bitirmek 1 yıldız, en fazla bir çarpmayla bitirmek 2 yıldız, en fazla bir çarpmayla ve süre halkası dolmadan bitirmek 3 yıldız. Halka senin tempona uyar ve asla geri sayım değildir. Sakin modda süre sayılmaz.' },
        { q: 'Kilitler ve anahtarlar nedir?', a: '18. seviyeden itibaren kilitli bir ok, anahtar oku tahtadan çıkana kadar hareket edemez. Kilitli oka dokunmak asla can götürmez.' },
        { q: 'Ok Koşusu nedir?', a: `10. seviyede açılan üç şeritli bir ok koşusu. Şerit değiştirmek ya da dönmek için sola veya sağa, zıplamak için yukarı, eğilmek için aşağı kaydır ve altın topla. Her 3 yeni seviyede bir bilet kazanırsın (aynı anda en fazla 3). Koşu yıldızları yeni dünyaları açmaya da sayılır.${runKeys}` },
        { q: 'Günlük bulmaca var mı?', a: 'Evet. Her gün herkes için aynı olan yeni bir Günün Bulmacası var. Çöz, serini koru ve ödül kazan.' },
        { q: 'Cansız oynanan bir mod var mı?', a: 'Evet. Ayarlardan Sakin modu aç; can olmadan kendi hızında oyna. Çarpmalar yine yıldız götürür, süre sayılmaz.' },
        { q: 'İnternetsiz ya da hesapsız oynanır mı?', a: 'Evet. Hesap gerekmez. iPhone uygulaması internetsiz oynanır; web sürümü sayfa yüklendikten sonra çalışmaya devam eder.' },
        { q: 'Hangi dilleri ve cihazları destekliyor?', a: `iPhone uygulaması 12 dilde: ${langs}. Web sürümü telefonda ya da bilgisayarda güncel bir tarayıcıda çalışır.${webLangs}` },
        { q: 'Verilerim nasıl kullanılıyor?', a: privacy },
      ];
}

/** Plain facts for llms-full.txt and featureList (EN). */
export const factLines: string[] = [
  `Name: ${NAME} (also "Slip Arrows")`,
  `Product page: ${abs(PATHS.en)} (Turkish: ${abs(PATHS.tr)})`,
  `Platforms: iPhone app (${APP_STORE_LIVE ? `on the App Store: ${APP_STORE_URL}` : 'coming soon to the App Store'}) and a free web version playable at ${abs(PATHS.en)}`,
  'Price: free. The iPhone app is free to play with ads (between levels and after leaving an Arrow Run, never during a puzzle, no banners; rewarded ads always optional). The web version has no ads.',
  'In-app purchases: none. Coins are earned only by playing and spent in the Shop on 6 arrow skins, 6 trails and 6 board finishes at fixed prices. Chests have fixed contents shown in advance; no random rewards.',
  `Languages (iPhone app): ${languageList('en')}.${WEB_BUILD_FULL ? '' : ' The browser version is currently an earlier build in English and Turkish.'}`,
  'Mechanics: tap or swipe an arrow to slide it off the board; blocked arrows bump back and cost a heart (3 per level); locks and keys from level 18; board shapes and stones; hints; Calm mode with no hearts.',
  'Stars: 1 for a clear, 2 with at most one bump, 3 with at most one bump and a finish inside a time ring that adapts to the player\'s pace (never a countdown).',
  'Boards: generated so a valid order always exists and checked by a solver; each attempt draws a fresh board at the same difficulty; one Daily Puzzle per day, the same for everyone.',
  'Arrow Run: a three-lane arrow runner that unlocks at level 10; one ticket every 3 new levels (up to 3); run stars count toward opening new worlds.',
  'Offline: the iPhone app plays offline. No account needed.',
  `Privacy policy: ${abs(PRIVACY_PATH)}`,
  `Support: ${SUPPORT_EMAIL}`,
  'Developer: Ömer Yasir Önal (Istanbul, Türkiye)',
];

/** One-line llms.txt entry. */
export const llmsLine = `free arrow escape puzzle for iPhone (free with ads, no in-app purchases${APP_STORE_LIVE ? '' : '; app coming soon'}) and the web (no ads); daily puzzle, locks and keys, Arrow Run, 12 languages, offline.`;

/** featureList for JSON-LD, per language. */
export const featureList = (lang: SaLang) => features.map((f) => `${f.h[lang]}: ${f.p[lang]}`);
