# Border Control 2048 · v1.2.2 · Steam yayın adımları

## Yayın Öncesi Son 5 Kontrol

- [ ] **Açık — Manuel** · [Ses-Karsilastirmasi.mp3](Ses-Karsilastirmasi.mp3) kaydını 24 saniye kulakla dinle. İlk 12 saniye v1.1.1, son 12 saniye v1.2.0. Son miksi kulaklık ve hoparlörle kontrol et.
- [ ] **Açık — Manuel** · İmzasız EXE’nin SHA-256 değerini doğrula. Düşük donanımlı fiziksel Windows 10/11 x64 cihazlarda açılışı ve kayıt aktarımını dene. SmartScreen uyarılarını kaydet.
- [ ] **Açık — Manuel** · Gerçek kontrolcüyle Steam Input klavye eşlemesini, iki dilde Tab ve Esc odağını, 960 × 540 ve 1280 × 720’de iki modun raporlarını dene.
- [ ] **Açık — Manuel** · Steamworks hesabı, Steam Direct ödemesi, mağaza metinleri, görseller, içerik beyanı ve destek bilgilerini doğrula. Mağaza sayfasını incelemeye gönder.
- [ ] **Açık — Manuel** · SteamPipe önizlemesini kontrol et, paketi yükleyip Steam’de dene ve derlemeyi incelemeye gönder. Yayın için onayları ve bekleme sürelerini kontrol et.

## 1. İmzasız Windows EXE’sini fiziksel cihazda dene

Önce proje kökünde `node scripts/smoke-test.cjs` ile hızlı testi çalıştır. Ek paket gerekmez. Ardından `node scripts/shift.test.cjs`, `node scripts/release-check.cjs` ve `node scripts/distribution-check.test.cjs` çalıştır. [Destek sayfasını](SUPPORT_FAQ.md) ve bağlantılarını kontrol et. GitHub Actions tamamlandığında manuel kontrolleri ayrıca yap. Sonuçlar kaydedilene kadar kutuları açık bırak.

[GitHub sürümünden](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/tag/v1.2.2) Windows x64 ZIP’ini ve `SHA256SUMS.txt` dosyasını indir. PowerShell’de `Get-FileHash .\Border-Control-2048-1.2.2-Windows-x64.zip` sonucunu listedeki ZIP özetiyle karşılaştır. Eşleşirse arşivi çıkar ve EXE’yi de aynı şekilde doğrula.

- [ ] **Açık — Manuel** · **Düşük donanım testi.** Düşük donanımlı fiziksel Windows 10 ve 11 x64 cihazlarda ilk beş dakikayı aşağıdaki sırayla dene. Cihaz özelliklerini, Windows sürümünü, EXE özetini, soğuk açılış süresini, en yüksek bellek ve disk kullanımını kaydet. 1280 × 720 ve 1920 × 1080’de kritik HAVA yüzdesini, gün geçişlerini ve tarama tepkisini kontrol et.

  - **0–1 dk** · Windows 10/11’de imzasız `Border Control 2048.exe` dosyasını aç. [SmartScreen](https://learn.microsoft.com/windows/apps/package-and-deploy/smartscreen-reputation) engellerse uyarıyı kaydet ve testi durdur. Korumayı kapatma.
  - **1–3 dk** · Ayrı test profilinde dili değiştir, telsizi Enter ile geç. Geiger’i, sesi ve iki damgayı dene. İlk günü `A D A D D A` ile bitirince 40 kredi ve 100 hava puanı kalmalı.
  - **3–5 dk** · İkinci güne geç, Esc ile sicili aç, tam ekranı dene. Ana menüden Sonsuz Nöbet’e gir. Uygulamayı kapatıp aç. Dil, iki modun ilerlemesi ve ilk başarımı kontrol et. [Donanım denetimlerini](LAUNCH_CHECKLIST.md) ayrıca tamamla.

Nöbetçi Sicili’nde **Kaydı Dışa Aktar** ile bir JSON yedeği indir. Windows ve tarayıcı arasında test profiliyle aktarımı dene. **İçe Aktar** ile dosyayı seç, önce iptal et ve kaydın değişmediğini doğrula. Ardından onayla. Ana menüde iki modun ve sicilin geri geldiğini kontrol et.

**Açık — Manuel** · Gerçek kontrolcüde **Steam Input** ile deneme için A → Enter, B → Backspace, X → T, Menü → Esc, RB → Tab ve LB → Shift+Tab eşlemesini kullanabilirsin. Bu düzen klavye girdileri gönderir. Oyun Gamepad API kullanmaz. Mağazada kontrolcü desteğini yalnızca doğrulanmış özelliklere göre bildir.

## 2. Son miksi kulakla kontrol et

- [ ] **Açık — Manuel** · **Dinleme testi.** Fiziksel cihazda imzasız EXE’yi kulaklık ve hoparlörle ayrı ayrı dinle. İlk gün ilk beş kişiyi onayla. Dördüncü ve beşinci kararlarda HAVA 50’ye ve 25’e inerken uğultunun tonu koyulaşmalı, müzik geri çekilmeli. Ardışık damgaları karşılaştır. Kısa yansımalar ve küçük ses farkları duyulmalı. İki eşikte de kısa efektler ve Geiger tıkırtıları seçilebilmeli. Masada 100 saniyeden uzun bekle, döngü birleşimlerinde ani ses veya kesinti olup olmadığını dinle. Çıkış ayarını, cihazı, tarihi ve sonucu [ses ölçümleriyle](LAUNCH_CHECKLIST.md) birlikte kaydet.

Dört efekt ve iki stereo döngü [ses kaynakları kaydında](../audio/LICENSES.md) belgelenmiştir. Dosya değişirse [ses kılavuzuna](../audio/README.md) uygun kayıtları `audio/` klasörüne koy. Kaynak, izin ve SHA-256 bilgilerini güncelle. Etkin ortam sesi ve müzik fragmana da girer. Proje kökünde sırayla `node audio/prepare.cjs`, `node scripts/build-release-bundle.cjs` ve `node scripts/release-check.cjs` çalıştır. Yeni Windows paketi üret ve yeniden test et.

## 3. Steamworks ve Windows yüklemesi

**Açık — Manuel** · [Steamworks kaydını](https://partner.steamgames.com/doc/gettingstarted/onboarding) tamamla. Uygulama başına [Steam Direct ücreti](https://partner.steamgames.com/doc/gettingstarted/appfee) 100 ABD doları veya yerel karşılığıdır. SDK’daki ContentBuilder’a [iki VDF şablonunu](steampipe/README.md) kopyala. `APP_ID` ve her iki `DEPOT_ID` alanına paneldeki sayıları gir. Test edilmiş EXE’yi `content\win64` altına koy. Başlatma dosyasını EXE adıyla eşleştir.

`builder` klasöründe `Preview` değeri 1 iken aşağıdaki komutla [eşlemeyi denetle](https://partner.steamgames.com/doc/sdk/uploading).

```powershell
.\steamcmd.exe +login STEAM_USER +run_app_build "..\scripts\app_build.vdf" +quit
```

Yalnız EXE listelenirse ayrı bir `app_upload.vdf` kopyasında `Preview` değerini 0 yap. Yükleme için komutu bu adla tekrarla. BuildID’yi kaydet ve Steam’den kurulumu test et.

## 4. Mağaza ve inceleme

**Açık — Manuel** · [Mağaza metinlerini](STEAM_LISTING.md), `capsules/` görsellerini, 1920×1080 oynanış görüntülerini ve fragmanı panele ekle. [Sekiz başarımın](ACHIEVEMENTS.json) TR/EN metinlerini hazırla. Steam bağlantısı test edilene kadar Steam Başarımları özelliğini ilan etme. [Beyanları](COMPLIANCE_NOTES.md) gerçek içerikle karşılaştır. [Çıkıştan önce](https://partner.steamgames.com/doc/store/releasing) mağaza ve oyun incelemelerini, bekleme sürelerini ve fiyatı doğrula.
