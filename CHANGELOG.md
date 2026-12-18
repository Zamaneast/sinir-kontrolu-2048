# Sınır Kontrolü: 2048 · Border Control: 2048

## v1.2.2 · Kayıt yedekleme / Save backups

**TR**

- Ana menüden veya Esc menüsünden **Nöbetçi Sicili**’ni aç. **Kaydı Dışa Aktar** ile iki modun ilerlemesini, rekorlarını, başarımlarını, son beş vardiyanı ve ses tercihini tek bir JSON dosyasına kaydet.
- **İçe Aktar** ile yedeği seç. Onaylarsan oyun kayıtları geri yükler ve ana menüye döner. Geçersiz dosyalar ve iptal edilen işlemler mevcut kaydı değiştirmez.
- Depolama engelliyse, kota dolduysa veya yerel kayıt bozuksa oyun bellekte sürer. Durum notunu gördüğünde sekmeyi kapatmadan yedek al.
- v0.2–v1.2.1 yerel kayıtları destekleniyor. Sürüm bilgisi taşıyan JSON yedekleri v1.2.2 ile başlıyor. Steam Cloud bağlantısı yok.

**EN**

- Open the **Officer File** from the main menu or the Esc menu. **Export Save** writes progress in both modes, personal bests, achievements, the last five shifts and your sound preference to one JSON file.
- Choose **Import Save** and select a backup. Confirm to restore it and return to the main menu. Cancelling or selecting an invalid file leaves the current save intact.
- If storage is blocked, full or corrupt, the game keeps running in memory. When the status message appears, export a backup before closing the tab.
- Local saves from v0.2 through v1.2.1 remain compatible. Versioned JSON backups start with v1.2.2. There is no Steam Cloud sync.

## v1.2.1 · Klavye ve vardiya özeti / Keyboard controls and shift summaries

**TR**

- Tab ve Shift+Tab ile seçilen düğme iki dilde de daha belirgin. Esc odağı **Devam Et** düğmesine taşır. Masaya dönünce önceki seçimine dönersin.
- Masada Enter veya A ile onayla, R, Backspace veya D ile reddet. T ile tara. Bir düğme seçiliyse Enter veya Boşluk o düğmeyi çalıştırır. Tek basışın iki karar vermesi engellendi.
- Rapor ve finalde kasa, HAVA ve doğru/yanlış sayılarını birlikte gör. Sabah kazanacağın hava miktarı %100 sınırını hesaba katar.
- Oyun kuralları ve sesler aynı kaldı. v0.2–v1.2.0 kayıtları destekleniyor.

**EN**

- Tab and Shift+Tab give the selected button a clearer outline in both languages. Esc focuses **Resume**. Returning to the desk restores your earlier focus.
- At the desk, press Enter or A to approve, R, Backspace or D to reject, and T to scan. Enter or Space activates a focused button. A single keypress can no longer trigger two decisions.
- Reports and final results show credits, AIR, correct calls and mistakes together. The overnight air gain accounts for the 100% cap.
- The rules and audio are unchanged. Saves from v0.2 through v1.2.0 are supported.

## v1.2.0 · Sığınağın sesleri / Sounds of the shelter

**TR**

- Masaya düşen kâğıdın hışırtısı, damga vuruşları, telsiz paraziti ve Geiger tıkırtıları her seferinde biraz farklı duyulur. Kısa yansımalar sığınağın kapalı mekân hissini güçlendirir.
- HAVA 50’ye ve 25’e indiğinde sığınak uğultusunun tonu koyulaşır. Ortam sesi ile müzik arasındaki yumuşak geçiş sürer.
- Altı özgün MP3 değişmedi. Yeni ses katmanları cihazında üretilir. İki modun kuralları, kayıtların ve başarımların korunur.

**EN**

- Each paper rustle, stamp, burst of radio static and Geiger click sounds a little different. Short reflections give the desk the acoustics of an enclosed bunker.
- As AIR drops to 50 and 25, the bunker hum takes on a darker tone. The balance between ambience and music still shifts gradually.
- The six original MP3s are unchanged. Your device generates the extra sounds locally. Both modes keep their rules, saves and achievements.

## v1.1.1 · Ses dengesi ve nöbet bilgileri / Audio balance and shift details

**TR**

- HAVA 50’ye ve 25’e düştüğünde ortam sesi ile müziğin dengesi yumuşak bir geçişle değişir. Kritik HAVA değerinin kontrastı artırıldı.
- Sonsuz Nöbet’te sabah bülteni bugünün, gün sonu raporu yarının doz sınırını gösterir. Her ikisinde de en iyi gününü ve doğru karar rekorunu görebilirsin.
- Ses seviyeleri yeniden dengelendi. Altı MP3, oyun kuralları, kayıtlar ve sekiz hikâye başarımı korundu.

**EN**

- The balance between bunker ambience and music shifts gently when AIR reaches 50 and 25. The critical AIR reading now has higher contrast.
- In Endless Shift, the morning bulletin shows today’s radiation limit and the evening report shows tomorrow’s. Both show your best day and your record for correct decisions.
- Audio levels have been rebalanced. The six MP3s, game rules, saves and eight story achievements carry over unchanged.

## v1.1.0 · Hava ve Sonsuz Nöbet / Air and Endless Shift

**TR**

- Her iki modda da HAVA 100 puanla başlar. Her hatalı onay 25 puan götürür. Her sabah en fazla 10 puan geri gelir. Sıfırda vardiya **Sığınak Kirlendi** sonucuyla hemen biter ve sicile işlenir.
- **Sonsuz Nöbet** ana menüden veya beş günlük hikâyenin finalinden açılır. Her gün altı kişi gelir. Dördüncü günden itibaren doz sınırı kademeli olarak düşer. Kasa eksiye indiğinde nöbet hemen biter.
- İki modun kayıtları ayrıdır. Eski kayıtlar 100 hava puanıyla devam eder. Sıfırlama diğer modu, rekorlarını, sicilini ve sekiz hikâye başarımını korur.
- Kâğıt, damga, telsiz ve Geiger için dört yeni ses eklendi. Masada 36 saniyelik sığınak ortamı ve 96 saniyelik müzik stereo döngüler hâlinde çalar.

**EN**

- AIR starts at 100 in both modes. Each wrong approval costs 25 points. Recover up to 10 points each morning. At zero, **Bunker Contaminated** ends the run immediately and goes on your record.
- Start **Endless Shift** from the main menu or after the five-day story. Screen six people each day as the radiation limit falls from day four onward. A negative balance ends the run immediately.
- The two modes save separately. Older saves resume with 100 air points. Resetting one mode keeps the other save, personal bests, history and eight story achievements.
- New paper, stamp, radio and Geiger effects accompany two stereo loops at the desk, with 36 seconds of bunker ambience and 96 seconds of music.

## v1.0.2 · Ses ve destek / Sound and support

- **TR** Sesi açtığında kısa bir tık duyarsın. Üç ses düğmesi de durumunu ekran okuyucuya bildirir. **EN** A short click plays when you enable sound. All three sound buttons announce their state to screen readers.
- **TR** [Destek sayfasına](steam_store/SUPPORT_FAQ.md) kayıtlar, Windows uyarıları ve erişilebilirlikle ilgili yanıtlar eklendi. **EN** The [support FAQ](steam_store/SUPPORT_FAQ.md) covers saves, Windows warnings and accessibility.
- **TR** Yayın öncesinde yerel belge bağlantıları ve SteamPipe şablonları denetleniyor. **EN** Release checks now cover local links in the guides and both SteamPipe templates.

## v1.0.1 · İlk bakım yaması / First maintenance patch

- **TR** Başarım bildirimleri alt durum şeridine taşındı. Kural Kitapçığı her karar sırasında okunabilir. **EN** Achievement notifications now sit in the lower status strip, keeping the rulebook in view.
- **TR** [Basın kitine](steam_store/PRESS_KIT.md) iki dilde tanıtım metinleri ve on Full HD ekran görüntüsü eklendi. **EN** The [press kit](steam_store/PRESS_KIT.md) includes Turkish and English copy and ten Full HD screenshots.

## v1.0.0 · İlk kararlı sürüm / Gold Master

- **TR** Windows paketi ve fragman artık aynı GitHub sürümünde. Paket içeriğini, sürümü ve dosya bütünlüğünü kontrol etmek için manifest ve SHA-256 özetleri eklendi. Oynanış ve kayıt biçimi korundu.
- **EN** The Windows build and trailer now ship in one GitHub release with a release manifest and SHA-256 checksums. Gameplay and the save format are unchanged.

## Önceki sürümler / Earlier releases

| Sürüm | Türkçe | English |
| --- | --- | --- |
| v0.9.0 | Sekiz yerel başarım ve son beş vardiyayı gösteren Nöbetçi Sicili | Eight local achievements and a log of the last five runs |
| v0.8.0 | Beş gün, 30 başvuru, telsiz bültenleri, insani istisnalar ve rüşvet | Five days, 30 applicants, radio bulletins, acts of mercy and a bribe |
| v0.7.0 | Steam simgeleri, içerik beyanı ve otomatik yayın denetimi | Steam icons, content disclosure notes and automated release checks |
| v0.6.0 | Mağaza görselleri, sesli oynanış fragmanı ve SteamPipe şablonları | Store art, gameplay trailer with sound and SteamPipe templates |
| v0.5.0 | İlk mağaza kapsülleri ve Windows simgesi | First store capsules and Windows icon |
| v0.4.0 | Türkçe ve İngilizce arayüz, duraklatma ve tam ekran | Turkish and English menus, pause and fullscreen |
| v0.3.0 | Başlık ekranı, üç final rütbesi ve taşınabilir Windows sürümü | Title screen, three final ranks and portable Windows build |
| v0.2.0 | Üç günlük kampanya, Geiger taraması, ses ve otomatik kayıt | Three-day campaign, Geiger scans, sound and autosave |
| v0.1.0 | İlk altı başvuru, damgalı kararlar ve gün sonu raporu | First six applicants, decision stamps and end-of-day report |
