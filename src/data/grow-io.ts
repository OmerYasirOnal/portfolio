/**
 * Snake Grow.io: single source of truth for the product pages (/grow-io/ EN, /grow-io/tr/ TR),
 * their JSON-LD, and the llms.txt / llms-full.txt game entry.
 *
 * Every fact is checked against the game repo (grow-io, release/1.6 = 1.6.0) by
 * scripts/audit/verify_claims.js (docs/1.6/claims.json) or the App Store lookup (docs/1.6/raw/itunes):
 * - 12 languages: game/index.html LANGS
 * - modes classic / rush (90 s) / bossrush: MODES, MODE_CARDS; 7 chapters with goals: CHAPTERS
 * - up to 16 AI rivals: MODES classic botCount (WORLD_BOTS_CLASSIC); the Boss lives only in Boss Rush; King +500/75, Boss +1000/100: KING_*, BOSS_* rewards
 * - power-ups speed / shield (helmet) / magnet: PU_TYPES (there is NO ghost power-up)
 * - bonus zones x1.2 to x2.5: ZONE_TYPES; combo up to x2: comboMult; pads: PAD_FX
 * - 39 skins, 4 hero skins (Samurai, Orbit, Kraken, Jet) and their powers: SKINS, HERO_POWERS
 * - boost: on-screen boost button, second finger, or double-tap and hold; 2x speed on a fuel bar, no length cost
 * - offline: no fetch / XHR / WebSocket in the game; scores saved on the device (localStorage).
 *   The host app still loads ads and sends Google Analytics for Firebase events when online
 *   (src/analytics.ts, privacy policy), so never write "makes no network calls".
 * - no in-app purchases; ads: interstitial, rewarded, app open, no banner (src/adService.ts, adPolicy.ts)
 * - iPhone and iPad (app.json supportsTablet); iOS 15.1+, age rating 4+, price free (App Store lookup)
 * Android is in closed testing only: never say it is on Google Play.
 *
 * V16_LIVE: flip to true only after Grow.io 1.6 is live on the App Store. It switches the boost
 * answer to the visible boost button and shows the 1.6 list. Until then nothing from 1.6 is claimed.
 * No "best" claims, no ratings, no em dashes, never call the game ad-free.
 */
export type GiLang = 'en' | 'tr';
type T = Record<GiLang, string>;

export const APP_STORE_ID = '6762146110';
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const SUPPORT_EMAIL = 'onalomer44@gmail.com';
/** Live App Store version and its release date. RELEASE STEP: set both dates to the real day 1.6.0 goes live, then push. */
export const VERSION = '1.6.0';
export const VERSION_DATE = '2026-12-16';
/** Last content change of these pages. */
export const DATE_MODIFIED = '2026-12-16';
export const MIN_IOS = '15.1';
export const AGE_RATING = '4+';
export const V16_LIVE = true;

export const SITE = 'https://omeryasironal.com';
export const PATHS: Record<GiLang, string> = { en: '/grow-io/', tr: '/grow-io/tr/' };
export const PRIVACY_PATH = '/grow-io/privacy/';
export const HOME_PATHS: Record<GiLang, string> = { en: '/en/', tr: '/' };
export const OTHER_GAME_PATHS: Record<GiLang, string> = { en: '/slip-arrows/', tr: '/slip-arrows/tr/' };

export const NAME = 'Snake Grow.io: Battle Arena';
export const ALT_NAMES = ['Snake Grow.io', 'Grow.io'];

export const abs = (p: string) => new URL(p, SITE).toString();

/** The 12 in-game languages (game/index.html LANGS order; Chinese is Traditional). */
export const LANGUAGES: { code: string; en: string; tr: string }[] = [
  { code: 'en', en: 'English', tr: 'İngilizce' },
  { code: 'tr', en: 'Turkish', tr: 'Türkçe' },
  { code: 'es', en: 'Spanish', tr: 'İspanyolca' },
  { code: 'pt', en: 'Portuguese', tr: 'Portekizce' },
  { code: 'fr', en: 'French', tr: 'Fransızca' },
  { code: 'de', en: 'German', tr: 'Almanca' },
  { code: 'it', en: 'Italian', tr: 'İtalyanca' },
  { code: 'ja', en: 'Japanese', tr: 'Japonca' },
  { code: 'ko', en: 'Korean', tr: 'Korece' },
  { code: 'zh-Hant', en: 'Chinese (Traditional)', tr: 'Çince (Geleneksel)' },
  { code: 'ru', en: 'Russian', tr: 'Rusça' },
  { code: 'id', en: 'Indonesian', tr: 'Endonezce' },
];
const listJoin = (items: string[], and: string) =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${and} ${items[items.length - 1]}`;
export const languageList = (lang: GiLang) => listJoin(LANGUAGES.map((l) => l[lang]), lang === 'en' ? 'and' : 've');

export const COVER = { src: { en: '/grow-io/cover-en.jpg', tr: '/grow-io/cover-tr.jpg' } as T, w: 1200, h: 675 };
export const ICON = '/grow-io/icon.png';

/** App Store screenshots (540x1170 WebP), with alts that describe what is on screen. */
export const SHOTS: { id: string; alt: T }[] = [
  { id: 'giant', alt: { en: 'A giant purple spotted snake looping through the arena past a bonus zone', tr: 'Arenada bir bonus bölgenin yanından kıvrılan dev mor benekli yılan' } },
  { id: 'king', alt: { en: 'The King, a golden rival snake with a crown, crosses the player’s path', tr: 'Taçlı altın rengi rakip yılan Kral, oyuncunun yolunu kesiyor' } },
  { id: 'boss', alt: { en: 'Boss Rush: a huge red boss snake circles the player', tr: 'Boss Rush: dev kırmızı boss yılanı oyuncunun etrafını sarıyor' } },
  { id: 'hero', alt: { en: 'The Samurai hero skin slices the tail of a rival snake', tr: 'Samuray kahraman görünümü rakip yılanın kuyruğunu kesiyor' } },
  { id: 'chapter', alt: { en: 'A chapter run: the snake heads for a bird nest full of eggs', tr: 'Bölüm oyunu: yılan yumurta dolu bir kuş yuvasına gidiyor' } },
  { id: 'shop', alt: { en: 'Skins screen with the Kraken hero selected and a grid of snakes', tr: 'Kraken kahramanı seçili, yılanların listelendiği görünüm ekranı' } },
];
export const shotSrc = (lang: GiLang, id: string) => `/grow-io/shot-${lang}-${id}.webp`;
export const SHOT_W = 540;
export const SHOT_H = 1173;

export const meta = {
  title: {
    en: 'Snake Grow.io: Free Offline Snake Game for iPhone and iPad',
    tr: 'Snake Grow.io: iPhone ve iPad için İnternetsiz Yılan Oyunu',
  } as T,
  description: {
    en: 'Free snake arena game for iPhone and iPad that plays offline: grow, cut off AI rivals, beat the King and the Boss. 7 chapters, hero skins, 12 languages.',
    tr: "iPhone ve iPad için ücretsiz, internetsiz yılan arenası: büyü, yapay zekâ rakiplerin önünü kes, Kral'ı ve Boss'u devir. 7 bölüm, kahraman görünümler, 12 dil.",
  } as T,
  ogTitle: { en: 'Snake Grow.io: Battle Arena', tr: 'Snake Grow.io: Battle Arena' } as T,
  ogAlt: {
    en: 'Grow.io logo with a smiling purple spotted snake',
    tr: 'Grow.io logosu ve gülümseyen mor benekli yılan',
  } as T,
  keywords: {
    en: 'snake game, snake io game, offline snake game, snake arena, slither game, iPhone snake game, iPad snake game',
    tr: 'yılan oyunu, internetsiz yılan oyunu, yılan io, yılan arenası, iPhone yılan oyunu, iPad yılan oyunu',
  } as T,
};

/** Small badge above the H1 (what is new in the live version). */
export const badge: T = { en: `Version ${VERSION}: bigger arena, boost button, new look`, tr: `Sürüm ${VERSION}: daha büyük arena, hız düğmesi, yeni görünüm` };

/** Answer-first definition right under the H1 (also the JSON-LD description). */
export const definition: T = {
  en: 'Snake Grow.io: Battle Arena is a free snake arena game for iPhone and iPad. Eat glowing food to grow longer, cut off up to 16 AI rival snakes, take down the King, chase the Boss in Boss Rush, and unlock hero skins with real powers. It plays offline.',
  tr: "Snake Grow.io: Battle Arena, iPhone ve iPad için ücretsiz bir yılan arenası oyunu. Parlayan yemleri yiyip uza, 16'ya kadar yapay zekâ rakip yılanın önünü kes, Kral'ı devir, Boss Rush'ta Boss'u avla, gerçek güçleri olan kahraman görünümlerini aç. İnternetsiz oynanır.",
};

/** The differentiator paragraph ("unlike typical snake .io games"). */
export const different: T = {
  en: 'Unlike typical snake .io games, Snake Grow.io is built to play alone, anywhere. Every rival is a computer-controlled snake, so there is no lag, no online cheaters and no waiting for a server, and the whole game plays offline. On top of the endless arena it adds 7 chapters with goals (collect eggs or gems, reach a length, take down a rival), 4 hero skins with real powers, bonus zones that multiply what you eat by x1.2 to x2.5, and a King and a Boss to hunt.',
  tr: "Diğer yılan .io oyunlarından farkı: Snake Grow.io tek başına, her yerde oynamak için yapıldı. Bütün rakipler bilgisayarın yönettiği yılanlar; gecikme, çevrim içi hileci ya da sunucu beklemek yok, oyunun tamamı internetsiz oynanır. Sonsuz arenanın üstüne hedefleri olan 7 bölüm (yumurta ya da elmas topla, belli bir uzunluğa ulaş, bir rakibi devir), gerçek güçleri olan 4 kahraman görünüm, yediğini x1.2 ile x2.5 arası katlayan bonus bölgeler, avlanacak bir Kral ve bir Boss ekler.",
};

/** Short "how to play" steps (the in-game guide). */
export const howTo: T[] = [
  { en: 'Drag your finger: the snake turns that way.', tr: 'Parmağını sürükle: yılan o yöne döner.' },
  { en: 'Boost: hold the boost button, or put a second finger down.', tr: 'Hızlan: hız düğmesine basılı tut ya da ikinci parmağını koy.' },
  { en: 'Eat to grow, score and earn coins. Keep eating to fill the combo bar for up to x2 growth.', tr: 'Ye: uzarsın, skorun ve altının artar. Arka arkaya yedikçe kombo dolar, büyümeyi x2’ye kadar katlar.' },
  { en: 'Make a rival’s head hit your body to knock it out. Head-on, the bigger snake wins.', tr: 'Rakibin kafası gövdene çarparsa elenir. Kafa kafaya çarpışmada büyük olan kazanır.' },
];

export const features: { h: T; p: T; color: string }[] = [
  {
    color: 'var(--cyan)',
    h: { en: '3 modes and 7 chapters', tr: '3 mod ve 7 bölüm' },
    p: { en: 'Classic (endless), Rush (90 seconds) and Boss Rush, plus 7 chapters from Meadow to Galaxy, each with its own goals.', tr: 'Klasik (sonsuz), Rush (90 saniye) ve Boss Rush; ayrıca Çayır’dan Galaksi’ye her birinin kendi hedefleri olan 7 bölüm.' },
  },
  {
    color: 'var(--gold)',
    h: { en: 'King and Boss', tr: 'Kral ve Boss' },
    p: { en: 'The King pays +500 score and 75 coins, the Boss in Boss Rush +1000 score and 100 coins.', tr: 'Kral +500 skor ve 75 altın, Boss Rush’taki Boss +1000 skor ve 100 altın verir.' },
  },
  {
    color: 'var(--pink)',
    h: { en: 'Hero skins with powers', tr: 'Güçleri olan kahraman görünümler' },
    p: { en: 'Samurai, Orbit, Kraken and Jet each have a power, among 39 skins and 5 trails.', tr: 'Samuray, Yörünge, Kraken ve Jet’in her birinin bir gücü var; toplam 39 görünüm ve 5 iz.' },
  },
  {
    color: 'var(--lime)',
    h: { en: 'Smart AI rivals', tr: 'Akıllı rakipler' },
    p: { en: 'Up to 16 AI snakes that cut you off, surround you and race you for power-ups.', tr: 'Önünü kesen, seni kuşatan ve güçler için yarışan 16’ya kadar yapay zekâ yılan.' },
  },
  {
    color: '#40c4ff',
    h: { en: 'Map events and power-ups', tr: 'Harita olayları ve güçler' },
    p: { en: 'Treasure, food rain, arrow speed pads, bonus zones up to x2.5, and speed, shield and magnet power-ups.', tr: "Hazine, yem yağmuru, oklu hız pistleri, x2.5'e kadar bonus bölgeler; hız, kalkan ve mıknatıs güçleri." },
  },
  {
    color: '#b388ff',
    h: { en: 'Offline, 12 languages', tr: 'İnternetsiz, 12 dil' },
    p: { en: 'On a plane, on the subway, anywhere. No account needed.', tr: 'Uçakta, metroda, her yerde. Hesap gerekmez.' },
  },
];

/** Upcoming 1.6 changes. Shown (and claimed) only when V16_LIVE is true. */
export const v16: T[] = [
  { en: 'Smoother steering: the stick follows your thumb, with a boost button on screen', tr: 'Daha rahat yönlendirme: kumanda parmağını izler, ekranda hız düğmesi var' },
  { en: 'A bigger arena with a new look on every classic run', tr: 'Daha büyük arena, her klasik oyunda yeni bir görünüm' },
  { en: 'Smaller snakes that are easier to catch, and extra coins for cutting a rival off', tr: 'Yakalaması kolay küçük yılanlar, rakibin önünü kesince fazladan altın' },
  { en: 'A goal on every classic run, missions that match your level and coins on every level up', tr: 'Her klasik oyunda bir hedef, seviyene uyan görevler, her seviyede altın' },
  { en: 'Daily gifts that do not reset when you miss a day', tr: 'Bir gün kaçırınca sıfırlanmayan günlük hediyeler' },
  { en: 'A new icon, a cleaner menu and a free snake called Twirl', tr: 'Yeni ikon, daha sade menü ve Sarmal adlı ücretsiz yılan' },
];

const dateText = (lang: GiLang, iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === 'en' ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const versionDateText = (lang: GiLang) => dateText(lang, VERSION_DATE);
export const modifiedDateText = (lang: GiLang) => dateText(lang, DATE_MODIFIED);

/** The fact block (rendered as a <dl>). Version is rendered separately with a <time>. */
export function facts(lang: GiLang): { k: string; v: string }[] {
  const en = lang === 'en';
  return en
    ? [
        { k: 'Price', v: 'Free. No in-app purchases.' },
        { k: 'Ads', v: 'Yes: ads between runs, optional rewarded videos and an ad when you return to the app. No banner ads.' },
        { k: 'Platforms', v: `iPhone and iPad (iOS ${MIN_IOS} or later). No Android version on Google Play yet.` },
        { k: 'Age rating', v: `${AGE_RATING} on the App Store` },
        { k: 'Languages', v: `12 languages: ${languageList('en')}` },
        { k: 'Offline', v: 'Yes, the game plays offline. Ads need a connection.' },
        { k: 'Modes', v: 'Classic (endless), Rush (90 seconds), Boss Rush and 7 chapters' },
        { k: 'Players', v: 'Single player against up to 16 AI snakes. No online players, scores stay on your device.' },
        { k: 'Skins', v: '39 skins, including 4 hero skins with powers, and 5 trails' },
        { k: 'Developer', v: 'Ömer Yasir Önal (Istanbul, Türkiye)' },
      ]
    : [
        { k: 'Fiyat', v: 'Ücretsiz. Uygulama içi satın alma yok.' },
        { k: 'Reklam', v: 'Var: oyunlar arasında reklam, isteğe bağlı ödüllü videolar ve uygulamaya dönünce bir reklam. Banner reklam yok.' },
        { k: 'Platform', v: `iPhone ve iPad (iOS ${MIN_IOS} ve üstü). Google Play'de Android sürümü henüz yok.` },
        { k: 'Yaş sınırı', v: `App Store'da ${AGE_RATING}` },
        { k: 'Diller', v: `12 dil: ${languageList('tr')}` },
        { k: 'İnternetsiz', v: 'Evet, oyun internetsiz oynanır. Reklamlar için bağlantı gerekir.' },
        { k: 'Modlar', v: 'Klasik (sonsuz), Rush (90 saniye), Boss Rush ve 7 bölüm' },
        { k: 'Oyuncular', v: "Tek oyunculu, 16'ya kadar yapay zekâ yılana karşı. Çevrim içi oyuncu yok, skorlar cihazında kalır." },
        { k: 'Görünümler', v: 'Güçleri olan 4 kahraman dahil 39 görünüm ve 5 iz' },
        { k: 'Geliştirici', v: 'Ömer Yasir Önal (İstanbul, Türkiye)' },
      ];
}

export interface GiFaq { q: string; a: string }

/** Visible FAQ per language; FAQPage JSON-LD is built from exactly this list. */
export function faq(lang: GiLang): GiFaq[] {
  const en = lang === 'en';
  const boost = V16_LIVE
    ? en
      ? 'Hold the boost button on screen, or put a second finger down while you steer. '
      : 'Ekrandaki hız düğmesine basılı tut ya da yön verirken ikinci parmağını koy. '
    : en
      ? 'Double-tap and hold, or put a second finger on the screen while you steer. '
      : 'Yön verirken çift dokunup basılı tut ya da ekrana ikinci parmağını koy. ';
  return en
    ? [
        { q: 'Is Snake Grow.io free?', a: 'Yes. It is free to download and free to play, and there are no in-app purchases. Coins are earned in the game; nothing is sold. The game shows ads.' },
        { q: 'Does Snake Grow.io have ads?', a: 'Yes. An ad can appear when you leave the end-of-run screen: never on your first run of a session, never after a run in which you chose a rewarded video, and usually only after every second run (or after one long run). Rewarded videos are always optional: continue a run, double the coins from a run, get bonus coins or try a skin for the next run. An ad may also show when you come back to the app after a while. There are no banner ads.' },
        { q: 'How do you boost in Snake Grow.io?', a: `${boost}Boost doubles your speed and runs on a fuel bar that refills by itself, so it does not cost you length. The Jet hero skin makes the fuel last twice as long.` },
        { q: 'Can I play Snake Grow.io offline?', a: 'Yes. You do not need a connection to play, so it works on a plane, on the subway or anywhere without Wi-Fi. Only ads need a connection. Your scores and progress are saved on your device.' },
        { q: 'Is Snake Grow.io multiplayer?', a: 'No. It is a single-player game against up to 16 computer-controlled snakes, so there is no lag and no online cheaters. There is no online leaderboard; your best scores are kept on your device.' },
        { q: 'Is Snake Grow.io OK for kids?', a: `It is rated ${AGE_RATING} on the App Store. There are no in-app purchases, no chat and no online players. It does show ads (no banners), and rewarded videos are always optional.` },
        { q: 'What languages does Snake Grow.io support?', a: `12 languages: ${languageList('en')}.` },
        { q: 'What are the game modes?', a: 'Classic is endless with up to 16 AI rivals. Rush gives you 90 seconds to score as much as you can. Boss Rush sends bosses one after another. There are also 7 chapters (Meadow, Desert, Glacier, Jungle, Volcano, Abyss and Galaxy), each with goals such as collecting eggs or gems, reaching a length or taking down rivals.' },
        { q: 'What do hero skins do?', a: 'Each of the 4 hero skins has a small power. Samurai’s sword slices a rival’s tail every 6 seconds. Orbit’s orbs pull nearby food and absorb one fatal hit, then recharge. Kraken’s claws catch a smaller rival beside your head every 8 seconds. Jet’s boost fuel lasts twice as long and refills faster.' },
        { q: 'How is Snake Grow.io different from other snake .io games?', a: 'Every rival is an AI snake, so it plays offline with no lag or cheaters. It adds 7 chapters with goals, 4 hero skins with powers, bonus zones from x1.2 to x2.5, and a King and a Boss to hunt.' },
        { q: 'Which devices does it run on?', a: `iPhone and iPad with iOS ${MIN_IOS} or later. There is no Android version on Google Play yet.` },
        { q: 'How is my data used?', a: 'See the privacy policy at omeryasironal.com/grow-io/privacy/. The game uses Google AdMob for ads and Google Analytics for Firebase for anonymous usage statistics.' },
      ]
    : [
        { q: 'Snake Grow.io ücretsiz mi?', a: 'Evet. Ücretsiz indirilir, ücretsiz oynanır ve uygulama içi satın alma yoktur. Altın oyunda kazanılır, hiçbir şey satılmaz. Oyunda reklam vardır.' },
        { q: "Snake Grow.io'da reklam var mı?", a: 'Var. Oyun sonu ekranından çıkarken reklam çıkabilir: oturumun ilk oyununda asla, ödüllü video seçtiğin oyunun ardından asla; genellikle iki oyunda bir (ya da uzun bir oyundan sonra). Ödüllü videolar her zaman isteğe bağlıdır: oyuna devam etmek, oyunun altınını ikiye katlamak, bonus altın almak ya da sıradaki oyunda bir görünümü denemek için. Bir süre sonra uygulamaya döndüğünde de reklam çıkabilir. Banner reklam yoktur.' },
        { q: "Snake Grow.io'da nasıl hızlanılır?", a: `${boost}Hızlanınca hızın ikiye katlanır. Kendiliğinden dolan bir yakıt çubuğuyla çalışır, uzunluğundan götürmez. Jet kahraman görünümü yakıtı iki kat uzun dayandırır.` },
        { q: 'Snake Grow.io internetsiz oynanır mı?', a: 'Evet. Oynamak için bağlantı gerekmez; uçakta, metroda, Wi-Fi olmayan her yerde oynanır. Yalnızca reklamlar için bağlantı gerekir. Skorların ve ilerlemen cihazında saklanır.' },
        { q: 'Snake Grow.io çok oyunculu mu?', a: "Hayır. 16'ya kadar bilgisayarın yönettiği yılana karşı tek oyunculu bir oyun; bu yüzden gecikme ve çevrim içi hileci yok. Çevrim içi skor tablosu yok; en iyi skorların cihazında tutulur." },
        { q: 'Snake Grow.io çocuklar için uygun mu?', a: `App Store'da ${AGE_RATING} yaş sınırıyla yer alıyor. Uygulama içi satın alma, sohbet ve çevrim içi oyuncu yok. Reklam gösterir (banner yok); ödüllü videolar her zaman isteğe bağlıdır.` },
        { q: 'Snake Grow.io hangi dilleri destekliyor?', a: `12 dil: ${languageList('tr')}.` },
        { q: 'Oyun modları neler?', a: "Klasik, 16'ya kadar yapay zekâ rakiple sonsuz oynanır. Rush'ta en yüksek skoru yapmak için 90 saniyen var. Boss Rush art arda boss gönderir. Ayrıca her birinin yumurta ya da elmas toplamak, belli bir uzunluğa ulaşmak ya da rakipleri devirmek gibi hedefleri olan 7 bölüm var: Çayır, Çöl, Buzul, Orman, Volkan, Derinlik ve Galaksi." },
        { q: 'Kahraman görünümler ne işe yarar?', a: '4 kahraman görünümün her birinin küçük bir gücü var. Samuray’ın kılıcı 6 saniyede bir rakibin kuyruğunu keser. Yörünge’nin küreleri yakındaki yemi çeker ve bir ölümcül çarpmayı karşılayıp yeniden dolar. Kraken’in pençeleri 8 saniyede bir kafanın yanındaki küçük bir rakibi yakalar. Jet’in hız yakıtı iki kat uzun dayanır ve daha hızlı dolar.' },
        { q: 'Snake Grow.io diğer yılan .io oyunlarından nasıl ayrılıyor?', a: "Bütün rakipler yapay zekâ yılan; bu yüzden internetsiz, gecikmesiz ve hilecisiz oynanır. Hedefleri olan 7 bölüm, güçleri olan 4 kahraman görünüm, x1.2 ile x2.5 arası bonus bölgeler, avlanacak bir Kral ve bir Boss ekler." },
        { q: 'Hangi cihazlarda çalışır?', a: `iOS ${MIN_IOS} ve üstü iPhone ve iPad. Google Play'de Android sürümü henüz yok.` },
        { q: 'Verilerim nasıl kullanılıyor?', a: 'Ayrıntılar omeryasironal.com/grow-io/privacy/ adresindeki gizlilik politikasında. Oyun reklam için Google AdMob, anonim kullanım istatistikleri için Google Analytics for Firebase kullanır.' },
      ];
}

/** Plain facts for llms-full.txt (EN). Order matters for quoting: price, ads, age, languages first. */
export const factLines: string[] = [
  `Name: ${NAME} (also "Snake Grow.io")`,
  `Product page: ${abs(PATHS.en)} (Turkish: ${abs(PATHS.tr)})`,
  `App Store: ${APP_STORE_URL}`,
  'Price: free. No in-app purchases.',
  'Ads: yes. Interstitial ads when leaving the end-of-run screen (never on the first run of a session, usually every second run or after one long run), optional rewarded videos (continue, double coins, bonus coins, skin trial) and an app open ad on return. No banner ads.',
  `Age rating: ${AGE_RATING} on the App Store.`,
  `Languages: 12 (${languageList('en')}).`,
  `Platforms: iPhone and iPad, iOS ${MIN_IOS} or later. Not on Google Play.`,
  'Offline: plays fully offline; ads need a connection. Scores are saved on the device; no online leaderboard, no online players.',
  'Modes: Classic (endless, up to 16 AI rivals), Rush (90 seconds), Boss Rush, and 7 chapters with goals (Meadow, Desert, Glacier, Jungle, Volcano, Abyss, Galaxy).',
  'Rewards: King +500 score and 75 coins; Boss +1000 score and 100 coins. Bonus zones x1.2 to x2.5; combo up to x2 growth.',
  'Power-ups: speed, shield (helmet) and magnet. Pads: arrow speed pads, mud and brake.',
  'Skins: 39 skins and 5 trails; 4 hero skins with powers (Samurai, Orbit, Kraken, Jet).',
  'Controls: drag to steer; boost with the on-screen button or a second finger (2x speed on a refilling fuel bar, no length cost).',
  `Version: ${VERSION} (${VERSION_DATE}).`,
  `Privacy policy: ${abs(PRIVACY_PATH)}`,
  `Support: ${SUPPORT_EMAIL}`,
  'Developer: Ömer Yasir Önal (Istanbul, Türkiye)',
];

/** One-line llms.txt entry. */
export const llmsLine = `free snake arena game for iPhone and iPad (free with ads, no in-app purchases, rated ${AGE_RATING}); grow, cut off up to 16 AI rivals, beat the King and the Boss; 7 chapters, hero skins with powers, 12 languages, plays offline. Turkish page: ${abs(PATHS.tr)}. On the App Store: ${APP_STORE_URL}`;

/** featureList for JSON-LD, per language. */
export const featureList = (lang: GiLang) => features.map((f) => `${f.h[lang]}: ${f.p[lang]}`);
