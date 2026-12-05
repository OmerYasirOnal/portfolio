# omeryasironal.com: müşteri kazanımı planı (5 Aralık 2026)

Amaç: siteye gelen herkes 5 saniyede şunu anlasın: "İstanbul'da freelance çalışan bir bilgisayar
mühendisi; web sitesi kuruyor, Google'da çıkarıyor, Google Ads yönetiyor." Ve bu iş A2 Reklam'ı
hiçbir şekilde zayıflatmasın.

## Uygulananlar

- 5 Ara 2026 12:17, portfolio PR #13 canlı: bölüm 4.5'teki A2 düzeltmeleri, ana sayfa ve hizmetler
  title/H1/description (bölüm 2), ArtFlare gizli repo linki kaldırıldı (master link denetimi
  bu yüzden kırmızıydı). Vaka sayfası başlığı (bölüm 4.2) henüz değişmedi.
- 5 Ara 2026 12:04, a2reklam.com footer kredisi omeryasironal.com'a (a2reklam-website PR #79).

### Kalan işler (9 Ara 2026 Çarşamba 13:00 için anımsatıcı kuruldu)

1. **Hizmet sayfaları:** `/web-tasarim/`, `/seo/`, `/google-ads-yonetimi/` (bölüm 3). Önce bölüm 7'deki
   liste Keyword Planner'da ölçülür, başlıklar o sayıyla seçilir.
2. **Eğik çizgi kopyası:** `/contact` ve `/contact/` ikisi de 200. `vercel.json`'a
   `"trailingSlash": true` eklenmeden önce form ve `/api/` isteklerinin yönlendirmeden etkilenmediği
   önizleme ortamında denenir (308, POST'u korur ama sınanmadı).
3. **Profil linkleri (Ömer elle yapar):** LinkedIn "Website" alanı, GitHub profil URL'si, Instagram
   biyografisi omeryasironal.com olsun.
4. **A2 vaka sayfası başlığı:** hâlâ "A2 Reklam | Çalışmalar | Ömer Yasir Önal". "a2 reklam"
   aramasında 9. sıradayız, A2'nin gerisinde; şimdilik bilinçli olarak bırakıldı. GSC'de A2'nin
   önüne geçersek bölüm 4.2'deki başlık uygulanır.
5. **P2:** Öz & Saye ve Parla Deniz footer kredisi, ana sayfa sadeleştirme, `/google-isletme-profili/`.

## 1. Ölçüm: şu an neredeyiz

Kaynak: Search Console `sc-domain:omeryasironal.com`, 11 Kas - 3 Ara 2026 (verinin başladığı gün
11 Kas), ve canlı sayfaların 5 Ara 2026 12:00'de çekilen HTML'i. Ham veri:
`/private/tmp/claude-501/s/213058615837/scratchpad/oyo/` (geçici; kalıcı gerekiyorsa taşınmalı).

| Ölçüm | Değer | Ne demek |
|---|---:|---|
| Toplam gösterim / tık (23 gün) | 118 / 2 | Site Google'da neredeyse görünmüyor |
| Hizmet sorgusundan gösterim (web, seo, ads, site) | 0 | Satılan hiçbir hizmette çıkmıyoruz |
| Kuran Reels sayfalarından gösterim | 48 (%41) | Görünürlüğün en büyük payı iş getirmeyen konudan |
| "a2 reklam" sorgusunda gösterim, ortalama sıra | 4, 9,0 | A2'nin marka aramasında biz de çıkıyoruz |
| `/en/projects/a2reklam-video` gösterimi | 11 | En çok görünen 4. sayfa A2 vakası |
| Ölçülen 9 sayfada "web tasar" geçen sayfa | 0 | Türkçede en çok aranan kalıp hiç yok |
| Ana sayfa `<title>` uzunluğu | 89 karakter | Google ~60'ta keser; isim ve hizmet kayboluyor |
| `/contact` ve `/contact/` | ikisi de 200 | Eğik çizgili/çizgisiz kopya URL (canonical var ama 301 yok) |

Anahtar kelime hacmi ölçülemedi: A2'nin Ads API anahtarı "explorer" seviyesinde,
`generateKeywordHistoricalMetrics` kapalı. Bölüm 7'deki liste Keyword Planner'da (Ads arayüzü >
Araçlar > Anahtar Kelime Planlayıcı > Arama hacmi) elle bakılmalı; başlık kararı o sayıyla kesinleşir.

## 2. Konumlandırma

**Şu an:** "Web sitesi, reklam, sosyal medya ve video içerik · Bilgisayar Mühendisi". Üç ana alan,
artı mobil uygulama, yapay zekâ projeleri, akademik yayın, Kuran Reels, oyun gizlilik sayfaları ve
iş arayışı ("open to relocation", llms.txt) aynı vitrinde. Ziyaretçi "bu kişi tam ne yapıyor" diye
soruyor.

**Öneri:** tek cümlelik net kimlik, üç hizmet, gerisi ikinci planda.

- Kimlik: **"İstanbul'da freelance web tasarım, SEO ve Google Ads: Ömer Yasir Önal"**
- Ana hizmetler (ana sayfada bu üçü): Web tasarım (kurumsal site), SEO ve Google'da görünürlük
  (İşletme Profili dahil), Google Ads yönetimi.
- İkinci plan (alt sayfada kalır, ana sayfada tek satır): Reels/video, mobil uygulama, yapay zekâ
  otomasyonu.
- Fark yaratan söz: "Siteyi yapan, Google'da çıkaran ve reklamı yöneten aynı kişi; bilgisayar
  mühendisi." Bu doğru ve kanıtlı (A2, Öz & Saye, Parla Deniz).
- İş arayışı (CV, akademik yayın, TÜBİTAK) `/about` ve `/cv`'de kalır. Ana sayfada yalnız güven
  unsuru olarak bir satır. llms.txt'de önce freelance hizmet, iş arayışı ayrı paragrafta.

### Başlık ve metin önerileri (Keyword Planner sonucu gelince kesinleşir)

| Alan | Şu an | Öneri |
|---|---|---|
| Ana sayfa title | Ömer Yasir Önal \| Web Sitesi, Reklam, Sosyal Medya ve Video İçerik · Bilgisayar Mühendisi | Freelance Web Tasarım, SEO ve Google Ads \| Ömer Yasir Önal (57) |
| Ana sayfa H1 | İşletmeniz için web sitesi, reklam yönetimi ve video içerik. | İşletmeniz için web sitesi, Google'da görünürlük ve reklam yönetimi. |
| Ana sayfa description | (250+ karakter, 6 hizmet) | İstanbul'da freelance web tasarım, SEO ve Google Ads yönetimi. Siteyi kuran, Google'da çıkaran ve reklamı yöneten tek muhatap: bilgisayar mühendisi Ömer Yasir Önal. |
| Hizmetler title | Hizmetler: Web Sitesi, Reklam ve Sosyal Medya | Web Tasarım, SEO ve Google Ads Hizmetleri \| Ömer Yasir Önal |

"Web sitesi" kalıbı metinde kalsın; "web tasarım" eklensin (ikisi farklı aramalar).

### İsim yazımı

- Her yerde tam ad: **Ömer Yasir Önal**. Kısaltma yok ("Ömer Yasir" yalnız samimi metinde).
- Person şemasında `name: "Ömer Yasir Önal"`, `alternateName: ["Ömer Önal", "Omer Yasir Onal"]`
  (GSC'de "ömer önal" ve "ömer önal kimdir" aramaları var, 4 gösterim).
- `sameAs`: LinkedIn, GitHub, Instagram, App Store geliştirici sayfası. Bu profillerin hepsinde
  site linki omeryasironal.com olsun (LinkedIn "Website", GitHub profil URL'si).
- a2reklam.com footer'ı artık "Web tasarım, SEO ve Google Ads: Ömer Yasir Önal" yazıyor ve
  omeryasironal.com'a gidiyor (a2reklam-website PR #79). Öz & Saye ve Parla Deniz sitelerinde aynı
  kalıp kullanılsın: bağlantı metni yalnız isim, anahtar kelime linkte değil düz metinde.

## 3. Sayfa yapısı

Bugün tüm hizmetler `/services/` içinde kart. Her ana hizmetin kendi URL'si olmazsa Google o
aramaya bir sayfa eşleyemez.

| URL (öneri) | Hedef arama | İçerik |
|---|---|---|
| `/web-tasarim/` | web tasarım, web sitesi yaptırma, kurumsal web sitesi | Ne alırsınız, süreç, 3 gerçek örnek (ekran görüntüsü + link), SSS, iletişim |
| `/seo/` | seo hizmeti, seo uzmanı, google'da üst sıralara çıkma | Teknik SEO, yerel SEO, yapay zekâ aramaları; A2 ve Öz & Saye örneği (iç veri yok, bkz. bölüm 4) |
| `/google-ads-yonetimi/` | google ads yönetimi, google reklam verme | Hesap kurulumu, dönüşüm ölçümü, aylık yönetim, kapsam sınırı |
| `/google-isletme-profili/` | google haritalara işletme ekleme, işletme profili | Açma, doğrulama, düzen; küçük işletme için giriş hizmeti |
| `/services/` | (hub) | Dört sayfaya kısa kartlarla dağıtır |

- Mevcut sektör sayfaları (güzellik, kafe, psikolog) iyi bir temel; her birine "web tasarım"
  bölümü ve yeni hizmet sayfalarına iç link eklenir.
- Her hizmet sayfasında tek ana eylem: WhatsApp (zaten 13-33 WhatsApp bağlantısı var; sayfa başına
  bir üst, bir alt CTA yeter, fazlası dağıtır).
- Fiyat gösterilip gösterilmeyeceği senin kararın. Reels ve görünürlük paketlerinde fiyat var;
  web tasarımda "başlangıç" fiyatı yazılacaksa freelance/CLAUDE.md'deki saat ücreti ve emsallerden
  sen belirlersin.

## 4. A2 Reklam'ı etkilememe kuralları

1. **A2'nin iç verisi yazılmaz:** lead sayısı, dönüşüm, TBM, bütçe, ciro, kâr, reklam sonucu,
   müşteri adı. "A2 için X talep getirdim" türü cümle Osman'ın yazılı izni olmadan yok.
2. **A2'nin marka aramasında öne geçme:** "a2 reklam" aramasında şu an 9. sıradayız. Vaka sayfası
   başlığı "A2 Reklam" ile başlamasın: "Tabela firması için web sitesi ve Google Ads: A2 Reklam
   vaka çalışması". Sayfanın en üstünde a2reklam.com'a belirgin link. Logo/renk A2 sitesini taklit
   etmesin.
3. **Tabela kelimeleri hedeflenmez:** "tabela", "tabelacı", ilçe+tabela gibi aramalar için sayfa ya
   da başlık yok. A2 ile aynı aramada yarışmayız.
4. **Çıkar çatışması (öneri, karar senin):** başka tabela/reklam firmasına Google Ads ya da SEO
   hizmeti verilmez; sitede "tabela firmaları için" gibi bir sektör sayfası açılmaz.
5. **A2 hakkında eski/yanlış bilgi düzeltilir** (P0):
   - `src/content/projects/a2reklam.md`: "TR/EN/AR çok dilli" yanlış; a2reklam.com bugün yalnız
     Türkçe. "341 sayfa" eski; sitemap'te 171 sayfa + 10 video (5 Ara 2026). Sayı yazılacaksa
     "170+ sayfa" ya da sayısız "39 ilçe ve sektör sayfaları".
   - `src/data/landings.ts` satır 49, 95, 176, 213: "3 dilli site", "341 yerel SEO sayfası" aynı
     düzeltme.
   - `src/data/cv.ts` satır 64-65: "multi-language / çok dilli" aynı düzeltme.
   - `src/content/projects/a2reklam-video.md` problem metni: "çekim ekibi ya da bütçesi de yoktu"
     A2'yi küçük gösteriyor; "Instagram'da video yoktu; en güçlü kanıt, gerçek dükkânlara asılmış
     tabelalar, telefon galerisinde duruyordu" yeterli.
6. A2 hakkında yazılan her işletme gerçeği (proje sayısı, hizmet, konum) A2'nin kendi kaynağıyla
   aynı olur: `~/Projects/a2reklam-website/reklam/DURUM.md` ve `src/config/consts.ts`. Örnek: proje
   sayısı yazılacaksa "2.650+", "kendi atölyesi" denmez.

## 5. Teknik düzeltmeler

- **Eğik çizgi kopyası:** `vercel.json`'a `"trailingSlash": true`. Şu an `/contact` ve `/contact/`
  ikisi de 200; GSC'de ikisi ayrı satır olarak görünüyor.
- **Title uzunlukları:** 60 karakteri aşanlar kısaltılır (ana sayfa 89, kafe 102, psikolog 84, güzellik 81, /en/ 83).
- **Konu dağınıklığı:** Kuran Reels ve oyun gizlilik sayfaları (grow-io, sky-quarry) ana menüde ve
  ana sayfada yer almasın. Kalabilirler ama işletme kimliğini taşıyan sayfalardan ayrı dursunlar.
- **Ölçüm:** WhatsApp ve form tıklamaları olay olarak sayılıyor mu kontrol edilir (ConsentBanner
  var). Her ay GSC'de hizmet sorgusu gösterimi izlenir; hedef: 3 ay içinde hizmet sorgularından
  ilk gösterimler.
- **İşletme Profili (Google Haritalar):** kişisel freelance için hizmet bölgeli profil düşünülebilir
  ama Google'ın "müşteriyle yüz yüze temas" şartına uygunluğu doğrulanmadı; açmadan önce
  kurallara bakılır.

## 6. Öncelik sırası

| Sıra | İş | Neden |
|---|---|---|
| P0 | A2 hakkındaki eski bilgiyi düzelt (bölüm 4.5) | Yanlış bilgi yayında; hem bizi hem A2'yi etkiliyor |
| P0 | Ana sayfa title/H1/description (bölüm 2) | Hizmet aramasında 0 gösterimin ilk sebebi |
| P1 | `/web-tasarim/`, `/seo/`, `/google-ads-yonetimi/` sayfaları | Her aramaya eşlenecek sayfa |
| P1 | `trailingSlash: true` | Kopya URL |
| P1 | LinkedIn, GitHub, Instagram profillerinde site linki | İsim aramasında varlık bağlantısı |
| P2 | Öz & Saye ve Parla Deniz sitelerinde aynı footer kredisi | Gerçek müşteri sitelerinden bağlantı |
| P2 | Ana sayfa sadeleştirme (video/mobil/AI ikinci plana) | Net kimlik |
| P2 | `/google-isletme-profili/` sayfası | Küçük işletmeye giriş hizmeti |

## 7. Keyword Planner'da bakılacak liste (Türkiye, Türkçe)

web tasarım, web tasarımcı, freelance web tasarımcı, web sitesi yaptırma, kurumsal web sitesi,
web tasarım istanbul, web tasarım fiyatları, seo uzmanı, seo hizmeti, seo uzmanı istanbul,
google ads uzmanı, google ads yönetimi, google reklam verme, google haritalara işletme ekleme,
freelance seo, ömer yasir önal, ömer önal.

Karar kuralı: başlıkta hacmi en yüksek ve rekabeti makul olan iki kalıp kullanılır; diğerleri
hizmet sayfalarının H2 ve SSS'ine dağıtılır.
