---
title: UsageMeter
tagline_en: A Mac menu bar app I built to track Claude, ChatGPT and AGY limits and see how many tokens each project uses.
tagline_tr: Claude, ChatGPT ve AGY limitlerini takip etmek ve hangi projede kaç token kullandığımı görmek için geliştirdiğim Mac menü çubuğu uygulaması.
category: DevTool
group: product
image: usagemeter.webp
stack:
  - Swift 6
  - SwiftUI
status_en: 1.4.0 on GitHub and Homebrew · MIT
status_tr: 1.4.0 GitHub ve Homebrew’de · MIT
links:
  repo: https://github.com/OmerYasirOnal/UsageMeter
  live: https://omeryasironal.github.io/UsageMeter
  appstore: https://apps.apple.com/app/id6786227263
highlights_en:
  - The menu bar shows which limit is closest, when it resets and how many tokens Claude Code and Codex have used during the current five-hour and weekly windows.
  - I added filters for project and model, so I can trace a spike in the daily chart back to the work behind it.
  - The app keeps usage counts on the Mac, without saving message content.
highlights_tr:
  - Menü çubuğunda hangi limitin önce dolacağını, ne zaman yenileneceğini ve beş saatlik ya da haftalık dönemde Claude Code ile Codex’in kaç token kullandığını görebiliyorum.
  - Günlük grafikteki bir artışın hangi çalışmadan kaynaklandığını görmek için proje ve model filtreleri ekledim.
  - Uygulama mesaj içeriklerini saklamıyor. Kullanım geçmişi Mac’te kalıyor.
problem_en: While switching between tools, I kept asking two questions. How much of my limit is left, and which project accounted for today's usage?
problem_tr: Birkaç araç arasında geçiş yaparken iki soruya cevap arıyordum. Limitimin ne kadarı kaldı? Bugünkü kullanımın ne kadarı hangi projeye ait?
what_i_did_en: I combined a SwiftUI menu bar panel for a quick check with a dashboard for exploring usage over time. In 1.4.0 I added ChatGPT and AGY alongside Claude and brought Codex history into the same daily chart as Claude Code.
what_i_did_tr: Kalan limiti hızlıca görmek için SwiftUI ile bir menü çubuğu paneli, geçmişi incelemek için de ayrı bir grafik ekranı geliştirdim. 1.4.0 sürümünde Claude’un yanına ChatGPT ve AGY’yi ekledim. Codex ile Claude Code kullanımını aynı günlük grafikte birleştirdim.
featured: false
order: 10
---
