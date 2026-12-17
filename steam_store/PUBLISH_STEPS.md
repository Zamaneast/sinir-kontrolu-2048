# Border Control 2048 · v1.0.2 · Steam yayın adımları

## 1. Windows paketini beş dakikada dene

Önce proje kökünde `node scripts/release-check.cjs` ve `node scripts/distribution-check.test.cjs` çalıştır. [Destek sayfasını](SUPPORT_FAQ.md) ve bağlantılarını kontrol et.

[GitHub sürümünden](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/tag/v1.0.2) Windows x64 ZIP’ini ve `SHA256SUMS.txt` dosyasını indir. PowerShell’de `Get-FileHash .\Border-Control-2048-1.0.2-Windows-x64.zip` sonucunu listedeki ZIP özetiyle karşılaştır. Eşleşirse arşivi çıkar ve EXE’yi de aynı şekilde doğrula.

- **0–1 dk** · Windows 10/11’de imzasız `Border Control 2048.exe` dosyasını aç. [SmartScreen](https://learn.microsoft.com/windows/apps/package-and-deploy/smartscreen-reputation) engellerse uyarıyı kaydet ve testi durdur. Korumayı kapatma.
- **1–3 dk** · Ayrı test profilinde dili değiştir, telsizi Enter ile geç. Geiger’i, sesi ve iki damgayı dene. İlk günü `A D A D D A` ile bitirince 40 kredi kalmalı.
- **3–5 dk** · İkinci güne geç, Esc ile sicili aç, tam ekranı dene. Uygulamayı kapatıp aç. Dil, ilerleme ve ilk başarımı kontrol et. [Donanım denetimlerini](LAUNCH_CHECKLIST.md) ayrıca tamamla.

## 2. İsteğe bağlı sesler

Oyun Web Audio ile hazır. Sesleri değiştireceksen dağıtım hakkı olan beş [MP3’ü](../audio/README.md) kaynak kopyasının `audio/` klasörüne koy. Kaynak ve lisansı kaydet. Proje kökünde sırayla `node audio/prepare.cjs`, `node scripts/build-release-bundle.cjs` ve `node scripts/release-check.cjs` çalıştır. Değişiklik için yeni Windows paketi üret ve yeniden test et. Mevcut EXE değişmez.

## 3. Steamworks ve Windows yüklemesi

[Steamworks kaydını](https://partner.steamgames.com/doc/gettingstarted/onboarding) tamamla. Uygulama başına [Steam Direct ücreti](https://partner.steamgames.com/doc/gettingstarted/appfee) 100 ABD doları veya yerel karşılığıdır. SDK’daki ContentBuilder’a [iki VDF şablonunu](steampipe/README.md) kopyala. `APP_ID` ve her iki `DEPOT_ID` alanına paneldeki sayıları gir. Test edilmiş EXE’yi `content\win64` altına koy. Başlatma dosyasını EXE adıyla eşleştir.

`builder` klasöründe `Preview` değeri 1 iken aşağıdaki komutla [eşlemeyi denetle](https://partner.steamgames.com/doc/sdk/uploading).

```powershell
.\steamcmd.exe +login STEAM_USER +run_app_build "..\scripts\app_build.vdf" +quit
```

Yalnız EXE listelenirse ayrı bir `app_upload.vdf` kopyasında `Preview` değerini 0 yap. Yükleme için komutu bu adla tekrarla. BuildID’yi kaydet ve Steam’den kurulumu test et.

## 4. Mağaza ve inceleme

[Mağaza metinlerini](STEAM_LISTING.md), `capsules/` görsellerini, 1920×1080 oynanış görüntülerini ve fragmanı panele ekle. [Sekiz başarımın](ACHIEVEMENTS.json) TR/EN metinlerini hazırla. Steam bağlantısı test edilene kadar Steam Başarımları özelliğini ilan etme. [Beyanları](COMPLIANCE_NOTES.md) gerçek içerikle karşılaştır. [Çıkıştan önce](https://partner.steamgames.com/doc/store/releasing) mağaza ve oyun incelemelerini, bekleme sürelerini ve fiyatı doğrula.
