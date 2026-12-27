---
title: AgentSes
category: AI-Agents
tagline_tr: Mac’te uygulamaları Türkçe veya İngilizce konuşarak kullanmak için geliştirdiğim sesli yapay zekâ asistanı.
tagline_en: A voice assistant I’m building to control Mac apps in Turkish or English.
status_tr: Geliştirme aşamasında
status_en: In development
stack: [Swift, macOS, Claude Code]
problem_tr: “Hesap makinesini aç” gibi kısa bir komutla uzun bir mesajı dikte etmek farklı şeyler. Konuşurken duraksadığımda asistanın sözümün bittiğini sanmasını nasıl önleyebilirim? Bir yandan da basit bir komutta beklemek istemiyorum.
problem_en: Opening Calculator with a short command is different from dictating a long message. How can the assistant tell a pause from the end of a sentence without making a simple command feel slow?
what_i_did_tr: Konuşmayı Mac’te yazıya çeviren bir arayüz geliştirdim. Kısa komutları doğrudan cihazda işleyen bir katman ekledim. Birden fazla adım gerektiren işlerde Claude Code hangi işlemin sırada olduğuna karar veriyor. Asistanın ekranda nereye yöneldiğini görebilmek için ona ayrı bir imleç tasarladım.
what_i_did_en: I built a Mac interface that transcribes speech locally. A local command handler processes short instructions, while Claude Code plans the next action for more involved tasks. I designed a separate pointer so I could follow the assistant’s actions on screen.
highlights_tr:
  - Türkçe cümlelerde geçen İngilizce teknik terimler için bir ses sözlüğü ekledim.
  - Yanıtı imlecin yanında gösteriyorum. İsteyen kullanıcı yanıtı sesli de dinleyebiliyor.
  - Uzun cümlelerdeki duraklamalar ve asistan konuşurken araya girip onu durdurma hâlâ üzerinde çalıştığım iki konu.
highlights_en:
  - I added a custom vocabulary for English technical terms in Turkish sentences.
  - Responses appear beside the pointer and can also be read aloud.
  - I’m still working on pauses during long sentences and interruptions while the assistant is speaking.
order: 0
---
