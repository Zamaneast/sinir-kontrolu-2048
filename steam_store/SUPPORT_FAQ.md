# Sınır Kontrolü: 2048 / Border Control: 2048

**Destek / Support · v1.2.2** · [Oyna / Play](https://zamaneast.github.io/sinir-kontrolu-2048/) · [Windows x64](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/tag/v1.2.2)

## Türkçe

**1. Kayıtlarım nerede?**

Tarayıcı oyunu ilerlemeni bu site için kullandığın profilde (`localStorage`), Windows uygulaması ise `%APPDATA%\Sinir-Kontrolu-2048` altında saklar. Kayıtlar eşitlenmez. Site verilerini silersen o sitedeki ilerlemen de silinir.

**2. Eski vardiyama devam edebilir miyim?**

Evet. v0.2–v1.2.1 yerel kayıtları desteklenir. Aynı tarayıcı profiliyle aynı adresi aç veya aynı Windows hesabıyla uygulamayı çalıştır. **Devam Et** hikâyeyi, **Sonsuz Nöbet · Devam** ayrı nöbet kaydını açar. Eski kayıtta hava değeri yoksa 100 puanla devam edersin.

**3. Windows neden uyarı gösteriyor?**

Uygulama imzasız olduğu için [SmartScreen](https://learn.microsoft.com/tr-tr/windows/apps/package-and-deploy/smartscreen-reputation) dosyayı tanımayabilir. Korumayı açık tut. ZIP ve EXE dosyalarının SHA-256 değerlerini [sürümdeki listeyle](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/download/v1.2.2/SHA256SUMS.txt) karşılaştır. Değerler farklıysa dosyayı çalıştırma. Windows engellerse [tarayıcıda oyna](https://zamaneast.github.io/sinir-kontrolu-2048/).

**4. Bir oyun ne kadar sürer? Yeniden oynarsam ne değişir?**

Hikâyede beş günde 30 başvuru için okuma hızına göre yaklaşık 10–15 dakika ayır. Farklı kararlar telsiz haberlerini, kasayı ve final rütbeni etkileyebilir. Nöbetçi Sicili’nde sekiz başarımı ve son beş vardiyanı görebilirsin. Sonsuz Nöbet’te her gün altı kişi gelir. Dördüncü günden itibaren doz sınırı düşer. Bugünün sınırı bültende, yarınınki gün sonu raporunda görünür. İki ekranda da rekorlarını görebilirsin. Kasa eksiye düştüğünde nöbet hemen biter. Başarımlar yalnız hikâyede açılır.

**5. Dili, sesi ve hareketleri nasıl ayarlarım?**

Başlık ekranında veya **Esc** menüsünde Türkçe ile İngilizce arasında geçiş yap. **Tab** ile ses düğmesine gel, **Enter** veya **Boşluk** ile değiştir. Sesi açınca kısa bir tık duyarsın. Hareketleri azaltmak için sisteminin hareket azaltma ayarını aç (`prefers-reduced-motion`).

**6. Hava neden azalıyor?**

Hatalı her onay 25 puan götürür. İki modda da her sabah 10 puan geri gelir ve 100’de durur. Gösterge 50 ve altında kehribar rengine, 25 ve altında yüksek kontrastlı kırmızıya döner. İki eşikte de sığınağın uğultusu koyulaşır ve müzik geri çekilir. Sıfırda **Sığınak Kirlendi** sonucu sicile işlenir. Nöbet hemen biter.

**7. Tek bir modu sıfırlayabilir miyim?**

Evet. O moddayken Esc menüsünden sıfırla. Diğer modun kaydı, geçmiş, başarımlar ve rekorlar kalır. Sicilde **Tüm Verileri ve Başarımları Sil** seçeneğini onaylarsan yalnız dil ve ses tercihlerin korunur.

**8. Peş peşe bastığım damgalar neden farklı duyuluyor?**

Kâğıt, damga, telsiz ve Geiger seslerinin hızı, tonu ve seviyesi her seferinde biraz değişir. Cihazın kısa yansımaları ve ek sesleri Web Audio ile üretir. Harici bir ses hizmeti gerekmez.

**9. Enter neden bazen damga yerine bir düğmeyi çalıştırıyor?**

Tab ile bir düğme seçtiğinde Enter veya Boşluk o düğmeyi çalıştırır. Masada Enter veya A onaylar, R, Backspace veya D reddeder. T ile tarayabilirsin. Esc ile duraklattığında odak **Devam Et** düğmesine geçer. Oyuna dönünce önceki odak geri gelir.

**10. Kontrolcü kullanabilir miyim?**

Steam Input’ta [örnek tuş eşlemesini](../README.md#steam-input-ile-örnek-tuş-eşlemesi) deneyebilirsin. Oyun klavye girdilerini alır. Yerel Gamepad API desteği yoktur.

**11. Kaydı nasıl dışa veya içe aktarırım?**

Ana menü veya Esc → **Başarımlar** → **Nöbetçi Sicili**. **Kaydı Dışa Aktar** ile JSON yedeği al. **İçe Aktar** ile uyumlu yedeği seç (en fazla 64 KiB). **Geri yükle** mevcut kaydı değiştirir ve ana menüye döndürür. İptal edersen veya dosya geçersizse kaydın korunur. JSON yedekleri v1.2.2 ile başlar. Steam Cloud eşitlemesi yoktur.

**12. Gizli sekmede veya depolama hatasında ne yapmalıyım?**

Gizli sekmeyi kapatmadan yedek al. Depolama engelliyse, kota doluysa veya yerel kayıt bozuksa oyun uyarı gösterir ve bellekte sürer. Yenilemeden önce JSON’u dışa aktar. Kalıcı depolamaya izin verilen normal bir pencerede geri yükle.

**13. Hatayı nereye bildirebilirim?**

[GitHub Issues](https://github.com/Zamaneast/sinir-kontrolu-2048/issues) sayfasında aynı sorunu ara. Bulamazsan sürümü, işletim sistemini, tarayıcıyı veya Windows uygulamasını, adımları ve beklediğin sonucu yaz. Ekran görüntülerinden kişisel bilgileri çıkar.

## English

**1. Where are my saves?**

The web game uses this site’s `localStorage` in your browser profile. The Windows app stores progress under `%APPDATA%\Sinir-Kontrolu-2048`. The two saves are separate. Clearing site data also removes your progress on that site.

**2. Can I continue an older shift?**

Yes. Local saves from v0.2 through v1.2.1 are supported. Use the same address and browser profile or the same Windows account. **Continue** opens the story. **Endless Shift · Resume** opens your separate endless save. Older saves without an air value resume at 100.

**3. Why does Windows show a warning?**

[SmartScreen](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation) may not recognize this unsigned app. Keep protection on. Compare the ZIP and EXE hashes with the [release checksums](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/download/v1.2.2/SHA256SUMS.txt). If either differs, do not run the file. If Windows blocks the app, [play in your browser](https://zamaneast.github.io/sinir-kontrolu-2048/).

**4. How long is a run? What changes if I play again?**

Allow about 10–15 minutes for the story’s five days and 30 applicants, depending on your reading pace. Different choices can change the radio news, your balance and your final rank. Check your eight achievements and compare your last five runs in the officer file. Endless Shift brings six people a day and a tighter radiation limit from day four. See today’s limit in the bulletin, tomorrow’s in the report and your personal bests in both. A negative balance ends it immediately. Only the story unlocks achievements.

**5. How do I change language, sound or motion?**

Switch between English and Turkish on the title screen or in the **Esc** menu. **Tab** to the sound button, then press **Enter** or **Space**. A short click plays when you turn sound on. Enable reduced motion in your system settings to limit animation (`prefers-reduced-motion`).

**6. Why is my air level falling?**

Each wrong approval costs 25 points in either mode. Recover 10 each morning, up to 100. The meter turns amber at 50 or less and high-contrast red at 25 or less. At each threshold the hum darkens and the music recedes. At zero, **Bunker Contaminated** ends your run immediately and goes on your record.

**7. Can I reset just one mode?**

Yes. Reset it from the pause menu. The other save, your personal bests, history and achievements stay intact. Confirming **Erase all data and achievements** in the officer file keeps only your language and sound preferences.

**8. Why do consecutive stamps sound different?**

The speed, tone and level of paper, stamp, radio and Geiger sounds vary slightly each time. Web Audio adds details and short reflections locally on your device. No external audio service is needed.

**9. Why does Enter sometimes activate a button instead of stamping?**

When Tab selects a button, Enter or Space activates it. At the desk, Enter or A approves, R, Backspace or D rejects, and T scans. Esc focuses **Resume**. Returning restores your previous focus.

**10. Can I use a controller?**

You can map controller buttons to keyboard inputs with Steam Input. For example, map A to Enter, B to Backspace, X to T, Menu to Esc, RB to Tab and LB to Shift+Tab. The game has no native Gamepad API support.

**11. How do I export or import a save?**

Main menu or Esc → **Achievements** → **Officer File**. Use **Export Save** to download a JSON backup. Choose **Import Save** and select a compatible file up to 64 KiB. **Restore** replaces your save and returns you to the main menu. Cancelling or choosing an invalid file leaves your save intact. JSON backups start with v1.2.2. Steam Cloud sync is unavailable.

**12. What if I use a private window or see a storage error?**

Export a backup before closing a private window. If storage is blocked, full or corrupt, a message appears and the game continues in memory. Export before reloading, then import in a regular window with storage enabled.

**13. Where can I report a bug?**

Search [GitHub Issues](https://github.com/Zamaneast/sinir-kontrolu-2048/issues) first. For a new report, include the game version, operating system, browser or Windows app, steps to reproduce and what you expected. Remove personal information from screenshots.
