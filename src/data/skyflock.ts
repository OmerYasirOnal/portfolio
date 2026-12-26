/**
 * Skyflock: single source of truth for the product pages (/skyflock/ EN, /skyflock/tr/ TR),
 * their JSON-LD, the llms.txt / llms-full.txt game entries and the home page games card.
 * The game was announced earlier as "Slip Arrows" (an arrow puzzle); vercel.json redirects the old URLs.
 *
 * Facts come from the game repo (slip-arrows/docs/suru-tasarim.md, src/adPolicy.ts). Keep them true:
 * - Flip APP_STORE_LIVE to true only after App Review approves the app (adds the Download button,
 *   installUrl, sameAs, offers.availability and the "on the App Store" wording).
 * - The browser version is a sample: the first place on the map, no ads (scripts/sync-skyflock.mjs).
 * No "best" claims, no ratings, never market the iPhone app as ad-free.
 */
export type SfLang = 'en' | 'tr';
type T = Record<SfLang, string>;

export const APP_STORE_ID = '6843277882';
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const APP_STORE_LIVE = false;
export const SUPPORT_EMAIL = 'onalomer44@gmail.com';
export const DATE_MODIFIED = '2026-12-26';

export const SITE = 'https://omeryasironal.com';
export const PATHS: Record<SfLang, string> = { en: '/skyflock/', tr: '/skyflock/tr/' };
export const PRIVACY_PATH = '/skyflock/privacy/';
export const PLAY_PATH = '/skyflock/play/';
/** Case study ("how it was built") on the portfolio, per language. */
export const PROJECT_PATHS: Record<SfLang, string> = { en: '/en/projects/skyflock/', tr: '/projects/skyflock/' };
export const PROJECTS_INDEX: Record<SfLang, string> = { en: '/en/projects/', tr: '/projects/' };

export const NAME = 'Skyflock: Bird Match Puzzle';
export const ALT_NAMES = ['Skyflock', 'Skyflock: Kuş Oyunu'];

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
export const languageList = (lang: SfLang) =>
  listJoin(LANGUAGES.map((l) => l[lang]), lang === 'en' ? 'and' : 've');

export const abs = (p: string) => new URL(p, SITE).toString();

/** Screenshots per language (built by scripts/build-skyflock-media.mjs from the game's own captures). */
const shot = (n: string, alt: T) => ({ w: 600, h: 1304, alt, src: { en: `/skyflock/shot-${n}-en.webp`, tr: `/skyflock/shot-${n}-tr.webp` } as T });
export const SHOTS: { src: T; w: number; h: number; alt: T }[] = [
  shot('home', { en: 'A flock flying toward the birdhouse in its own color', tr: 'Kendi rengindeki kuş evine uçan bir sürü' }),
  shot('combine', { en: 'Two special birds combining and sweeping rows and columns', tr: 'Birleşip sıraları süpüren iki özel kuş' }),
  shot('place', { en: 'A place on the map back to life, with the gifts shown openly', tr: 'Yeniden canlanan bir yer ve açıkça gösterilen hediyeler' }),
  shot('map', { en: 'The map winding through a canyon with a river', tr: 'Nehirli kanyondan geçen harita' }),
  shot('book', { en: 'The bird book page about the blue jay', tr: 'Kuş defterinde mavi alakarga sayfası' }),
];
export const POSTER = { src: { en: '/skyflock/poster-en.webp', tr: '/skyflock/poster-tr.webp' } as T, w: 780, h: 1695 };
export const OG = { en: '/skyflock/og-en.png', tr: '/skyflock/og-tr.png', w: 1200, h: 630 };
export const ICON = '/skyflock/icon.png';

export const meta = {
  title: {
    en: 'Skyflock: Cozy Bird Match Puzzle for iPhone',
    tr: 'Skyflock: Rahatlatıcı Kuş Oyunu, iPhone İçin',
  } as T,
  description: (APP_STORE_LIVE
    ? {
        en: 'Draw a line through birds of one color, let go, and the flock flies where you point. A cozy bird puzzle, free on iPhone. Try a sample in your browser.',
        tr: 'Aynı renk kuşları çiz, bırak, sürü gösterdiğin yöne uçsun. iPhone’da ücretsiz, rahatlatıcı bir kuş bulmacası. Örneğini tarayıcında dene.',
      }
    : {
        en: 'Draw a line through birds of one color, let go, and the flock flies where you point. Try a sample in your browser; iPhone app coming soon.',
        tr: 'Aynı renk kuşları çiz, bırak, sürü gösterdiğin yöne uçsun. Örneğini tarayıcında dene; iPhone uygulaması yakında.',
      }) as T,
  ogTitle: { en: 'Skyflock: Bird Match Puzzle', tr: 'Skyflock: Kuş Oyunu' } as T,
  ogAlt: {
    en: 'Skyflock app icon with a red cardinal, next to two boards full of colorful birds',
    tr: 'Kırmızı kardinalli Skyflock ikonu ve renkli kuşlarla dolu iki oyun tahtası',
  } as T,
  keywords: {
    en: 'bird puzzle game, bird match game, relaxing puzzle game, cozy puzzle game, line matching puzzle, offline puzzle',
    tr: 'kuş oyunu, birleştirme oyunu, patlatma oyunu, rahatlatıcı oyun, internetsiz bulmaca oyunu',
  } as T,
};

/** The answer-first definition shown right under the H1 (and used by llms.txt). */
export const definition: T = {
  en: 'Skyflock is a free, cozy bird puzzle for iPhone. Draw a line through birds of the same color and let go: the whole flock takes off in the direction of your last stroke and sweeps up everything in its path. Aim it at the little house in its color to bring the birds home.',
  tr: 'Skyflock, iPhone için ücretsiz ve rahatlatıcı bir kuş bulmacası. Aynı renk kuşların üstünden parmağınla geç ve bırak: bütün sürü son çizdiğin yöne havalanır ve yolundaki her şeyi süpürür. Kendi rengindeki küçük eve uçurursan kuşlar eve döner.',
};

export const availability: T = APP_STORE_LIVE
  ? {
      en: 'Free on iPhone, with ads. The first place on the map is free to try here in your browser. No sign-up.',
      tr: "iPhone'da ücretsiz ve reklamlı. Haritanın ilk yerini burada, tarayıcında deneyebilirsin. Kayıt gerekmez.",
    }
  : {
      en: 'Try the first place on the map here in your browser. The iPhone app is coming soon to the App Store. No sign-up.',
      tr: "Haritanın ilk yerini burada, tarayıcında dene. iPhone uygulaması yakında App Store'da. Kayıt gerekmez.",
    };

/** Shown next to the embedded game: the browser version is a sample, not the whole game. */
export const webNote: T = {
  en: 'This is a sample: the first place on the map, with no ads. The other places are in the iPhone app.',
  tr: 'Bu bir örnek: haritanın ilk yeri, reklamsız. Öteki yerler iPhone uygulamasında.',
};

export const howTo: { en: string; tr: string }[] = [
  { en: 'Draw a line through birds of the same color that touch each other, straight or diagonal.', tr: 'Birbirine değen aynı renk kuşların üstünden geç; düz ya da çapraz olabilir.' },
  { en: 'Let go. The flock flies the way your last stroke points and sweeps up what is in its path.', tr: 'Bırak. Sürü son çizdiğin yöne uçar ve yolundakileri süpürür.' },
  { en: 'Aim a flock at the birdhouse in its own color to bring those birds home.', tr: 'Sürüyü kendi rengindeki kuş evine uçur, kuşlar eve dönsün.' },
  { en: 'Draw longer flocks. They leave special birds behind that clear whole rows or everything around them.', tr: 'Uzun sürüler çiz. Geride bütün sırayı ya da çevresini açan özel kuşlar kalır.' },
  { en: 'Bring two special birds together for a much bigger effect.', tr: 'İki özel kuşu bir araya getir, etkisi çok daha büyük olur.' },
  { en: 'Reach the goals at the top before you run out of moves. There is no clock.', tr: 'Hamlelerin bitmeden yukarıdaki hedefleri tamamla. Süre yok.' },
];

export const features: { h: T; p: T }[] = [
  { h: { en: 'You choose the direction', tr: 'Yönü sen seçersin' }, p: { en: 'The same line can end in different places. Your last stroke decides where the flock goes.', tr: 'Aynı çizgi başka yerlere varabilir. Sürünün nereye gideceğini son çizgin belirler.' } },
  { h: { en: 'Birds that come home', tr: 'Eve dönen kuşlar' }, p: { en: 'Fly each flock to the house in its color and watch the birds go in.', tr: 'Her sürüyü kendi rengindeki eve uçur ve kuşların içeri girişini izle.' } },
  { h: { en: 'Places that wake up', tr: 'Uyanan yerler' }, p: { en: 'A storm left a meadow, a lagoon, a canyon and more without color. Every level brings some back.', tr: 'Fırtına çayırı, lagünü, kanyonu ve daha fazlasını soldurdu. Her bölüm biraz renk getirir.' } },
  { h: { en: 'Special birds', tr: 'Özel kuşlar' }, p: { en: 'Arrow, storm and rainbow birds. Each has its own effect, and pairs have a new one.', tr: 'Ok, fırtına ve gökkuşağı kuşları. Her birinin etkisi ayrı, birleşince yenisi çıkar.' } },
  { h: { en: 'A bird book', tr: 'Kuş defteri' }, p: { en: 'Birds you bring home fill a book with short true facts about real birds.', tr: 'Eve getirdiğin kuşlar, gerçek kuşlar hakkında kısa ve doğru bilgilerle bir defteri doldurur.' } },
  { h: { en: "Today's flight", tr: 'Günün uçuşu' }, p: { en: 'One new board every day, the same for everyone. Share the path you took.', tr: 'Her gün herkes için aynı yeni bir tahta. Kendi yolunu paylaş.' } },
  { h: { en: 'No clock, no waiting', tr: 'Süre yok, beklemek yok' }, p: { en: 'Think as long as you like and try again as often as you like.', tr: 'İstediğin kadar düşün, istediğin kadar yeniden dene.' } },
  { h: { en: 'Open gifts', tr: 'İçi görünen hediyeler' }, p: { en: 'You always see what is in a gift before you open it. Nothing is left to chance.', tr: 'Hediyenin içinde ne olduğunu açmadan önce görürsün. Hiçbir şey şansa kalmaz.' } },
  { h: { en: '12 languages, offline', tr: '12 dil, internetsiz' }, p: { en: 'The iPhone app plays offline in 12 languages. No account needed.', tr: 'iPhone uygulaması 12 dilde internetsiz oynanır. Hesap gerekmez.' } },
];

/** Concrete differences (no "best" claims). */
export const different: T[] = [
  { en: 'Drawing is free: any line through touching birds of one color works, and its last stroke steers the flock.', tr: 'Çizmek serbest: birbirine değen aynı renk kuşlardan geçen her çizgi olur, son hareketin sürüyü yönlendirir.' },
  { en: 'No countdown, no lives to wait for.', tr: 'Geri sayım yok, beklenecek can yok.' },
  { en: 'No in-app purchases and no chance boxes: gifts show their contents before you open them.', tr: 'Uygulama içi satın alma ve şans kutusu yok: hediyeler içindekini açmadan önce gösterir.' },
  { en: 'Real birds: a cardinal, a canary, a blue jay, a budgerigar and an owl, each with its own page.', tr: 'Gerçek kuşlar: kardinal, kanarya, mavi alakarga, muhabbet kuşu ve baykuş, her birinin kendi sayfası var.' },
];

export interface SfFaq { q: string; a: string }

/** Visible FAQ per language; FAQPage JSON-LD is built from exactly this list. */
export function faq(lang: SfLang): SfFaq[] {
  const langs = languageList(lang);
  return lang === 'en'
    ? [
        { q: 'How do you play Skyflock?', a: 'Draw a line through birds of the same color and let go. The flock flies in the direction of your last stroke and sweeps up everything in its path. Reach the goals shown at the top before you run out of moves.' },
        { q: 'Is Skyflock free?', a: 'Yes. The iPhone app is free to play with ads. There are no in-app purchases. The browser sample is free and has no ads.' },
        { q: 'Does Skyflock have ads?', a: 'The iPhone app can show an ad between two levels, never in the middle of one, and it has no banner ads. Videos that give a bonus (extra moves, double coins or an extra helper) play only when you choose them.' },
        { q: 'Is there a timer or a lives system?', a: 'No. There is no clock, and you can try a level again right away as often as you like.' },
        { q: 'What are special birds?', a: 'Longer flocks leave one behind. An arrow bird sweeps a line, a storm bird clears what is around it, and a rainbow bird sends off every bird of one color. Two together do something bigger.' },
        { q: 'Is there a daily puzzle?', a: "Yes. Today's flight is one new board per day, the same for everyone. It opens after the first few levels." },
        { q: 'Are there random reward boxes?', a: 'No. Gifts on the map show exactly what is inside before you open them.' },
        { q: 'Can I play offline or without an account?', a: 'Yes. The iPhone app plays offline and needs no account.' },
        { q: 'Which languages does it support?', a: `The game is in 12 languages: ${langs}.` },
        { q: 'How is my data used?', a: 'See the privacy policy at omeryasironal.com/skyflock/privacy/. The iPhone app uses Google AdMob for ads and has no analytics SDK. The browser sample has no ads and no analytics; progress stays in your browser.' },
      ]
    : [
        { q: 'Skyflock nasıl oynanır?', a: 'Aynı renk kuşların üstünden parmağınla geç ve bırak. Sürü son çizdiğin yöne uçar, yolundaki her şeyi süpürür. Hamlelerin bitmeden yukarıdaki hedefleri tamamla.' },
        { q: 'Skyflock ücretsiz mi?', a: 'Evet. iPhone uygulaması ücretsizdir ve reklam içerir. Uygulama içi satın alma yok. Tarayıcıdaki örnek ücretsiz ve reklamsızdır.' },
        { q: "Skyflock'ta reklam var mı?", a: 'iPhone uygulaması iki bölüm arasında reklam gösterebilir; bölümün ortasında asla göstermez, banner reklam da yoktur. Ödül veren videolar (ek hamle, iki kat altın ya da ek yardımcı) yalnız sen istersen açılır.' },
        { q: 'Süre ya da can var mı?', a: 'Hayır. Süre yok; bir bölümü istediğin kadar, hemen yeniden deneyebilirsin.' },
        { q: 'Özel kuşlar nedir?', a: 'Uzun sürüler geride özel bir kuş bırakır. Ok kuşu bir sırayı süpürür, fırtına kuşu çevresini açar, gökkuşağı kuşu bir rengin bütün kuşlarını uçurur. İkisi bir araya gelince etkisi büyür.' },
        { q: 'Günlük bulmaca var mı?', a: 'Evet. Günün uçuşu her gün herkes için aynı olan yeni bir tahtadır. İlk birkaç bölümden sonra açılır.' },
        { q: 'Rastgele ödül kutusu var mı?', a: 'Hayır. Haritadaki hediyeler içinde ne olduğunu açmadan önce gösterir.' },
        { q: 'İnternetsiz ya da hesapsız oynanır mı?', a: 'Evet. iPhone uygulaması internetsiz oynanır ve hesap istemez.' },
        { q: 'Hangi dilleri destekliyor?', a: `Oyun 12 dilde: ${langs}.` },
        { q: 'Verilerim nasıl kullanılıyor?', a: 'Ayrıntılar omeryasironal.com/skyflock/privacy/ adresindeki gizlilik politikasında. iPhone uygulaması reklam için Google AdMob kullanır, analitik yazılımı yoktur. Tarayıcıdaki örnekte reklam ve analitik yok; ilerleme tarayıcında kalır.' },
      ];
}

/** Plain facts for llms-full.txt and featureList (EN). */
export const factLines: string[] = [
  `Name: ${NAME} (also "Skyflock"; an earlier arrow puzzle on this site was called "Slip Arrows")`,
  `Product page: ${abs(PATHS.en)} (Turkish: ${abs(PATHS.tr)})`,
  `Platforms: iPhone app (${APP_STORE_LIVE ? `on the App Store: ${APP_STORE_URL}` : 'coming soon to the App Store'}) and a free browser sample at ${abs(PATHS.en)}`,
  'Price: free. The iPhone app is free to play with ads (between levels, never during one, no banners; bonus videos always optional). The browser sample has no ads.',
  'In-app purchases: none. Gifts show their contents in advance; no random reward boxes.',
  `Languages: ${languageList('en')}.`,
  'Mechanics: draw a line through touching birds of one color; the flock flies in the direction of the last stroke and sweeps up what is in its path; birds flown to the house in their color come home; longer flocks leave special birds that can be combined. Limited moves per level, no timer, no lives.',
  "Daily: one board per day (Today's flight), the same for everyone.",
  'Offline: the iPhone app plays offline. No account needed.',
  `Privacy policy: ${abs(PRIVACY_PATH)}`,
  `Support: ${SUPPORT_EMAIL}`,
  'Developer: Ömer Yasir Önal (Istanbul, Türkiye)',
];

/** One-line llms.txt entry. */
export const llmsLine = `free, cozy bird matching puzzle for iPhone (free with ads, no in-app purchases${APP_STORE_LIVE ? '' : '; app coming soon'}) with a browser sample (no ads); draw a line and the flock flies where you point; daily board, 12 languages, offline.`;

/** featureList for JSON-LD, per language. */
export const featureList = (lang: SfLang) => features.map((f) => `${f.h[lang]}: ${f.p[lang]}`);
