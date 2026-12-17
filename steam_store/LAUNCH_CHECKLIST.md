# Sınır Kontrolü: 2048 · Yayın kontrol listesi

**v0.6.0 · Windows x64**

Her kutuyu ilgili testi veya işlemi tamamladığında işaretle.

## 1. Windows paketini düşük donanımda dene

- [ ] [GitHub Actions](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/build-windows.yml) içinde hedef sürümün son başarılı çalışmasını aç. **Artifacts** bölümünden `Border-Control-2048-0.6.0-Windows-x64.zip` arşivini indir. Arşivi çıkar ve `Border Control 2048.exe` dosyasını çalıştır.
- [ ] Düşük donanımlı Windows 10 ve 11 x64 bilgisayarlarda 720p ve 1080p dene. Açılış süresini, en yüksek RAM ve disk kullanımını kaydet. [Sistem gereksinimleri tahminlerini](STEAM_LISTING.md) ölçümlere göre düzelt.
- [ ] Üç günü oyna. Tarama, iki damga, kredi kesintisi, rapor ve finali doğrula. Türkçe ve İngilizce arasında geçiş yap. Esc, tam ekran, ses, kapatıp kayıttan devam ve sıfırlamayı dene.

## 2. Beş gerçek ses kaydını ekle ve yeniden paketle

- [ ] Ticari kullanıma ve dağıtıma izin veren kayıtların kaynağını, lisansını ve gerekli atıfları sakla. MP3 ve gömülü veriyi açık depoda paylaşma hakkını ayrıca doğrula.
- [ ] [Ses kılavuzuna](../audio/README.md) göre `audio/` klasörüne `paper.mp3`, `stamp_approve.mp3`, `stamp_reject.mp3`, `geiger_tick.mp3` ve `alarm_soft.mp3` ekle. Her kayıt en fazla 256 KiB ve 4 saniye olsun.
- [ ] Proje kökünde `node audio/prepare.cjs` çalıştır. **5 / 5** sonucunu kontrol et. Beş efekti de dinle. Güncel `audio/manifest.js` ile web paketini yenile. Windows iş akışı MP3’leri yeniden okuduğu için derlemede beş dosyanın da bulunduğunu doğrula. Yeni EXE ile ilk bölümdeki testleri tekrarla.

## 3. Steamworks hesabını ve uygulamayı hazırla

- [ ] [Steamworks geliştirici kaydını](https://partner.steamgames.com/doc/gettingstarted/onboarding) tamamla. Sözleşmeleri, kimlik ve banka bilgilerini kontrol et. [Vergi görüşmesinde](https://partner.steamgames.com/doc/finance/taxfaq) kişi veya kuruluş statüne ve vergi ikametine göre istenen formu doldur. W-8BEN yalnızca uygun durumlarda kullanılır.
- [ ] Uygulama başına [100 ABD doları Steam Direct ücretini](https://partner.steamgames.com/doc/gettingstarted/appfee) veya yerel karşılığını ve varsa vergileri hesaba kat. Ödemeden sonra uygulamayı oluştur ve AppID’yi kaydet. [İlk oyunlar için](https://partner.steamgames.com/steamdirect) ödeme ile çıkış arasında en az **21 gün** planla.

## 4. Mağazayı ve inceleme materyallerini hazırla

- [ ] [STEAM_LISTING.md](STEAM_LISTING.md) içindeki Türkçe ve İngilizce adları ve açıklamaları ilgili dil alanlarına aktar. Etiketleri, dil desteğini, gerçek geliştirici ve yayıncı bilgilerini, sistem gereksinimlerini, çıkış tarihini ve fiyatları doğrula.
- [ ] `steam_store/capsules/` altındaki dosyaları [ilgili görsel alanlarına](https://partner.steamgames.com/doc/store/assets) yükle. Logo ve panoramayı ayrı katmanlarda tut.
  - `header_capsule_920x430.png`
  - `small_capsule_462x174.png`
  - `main_capsule_1232x706.png`
  - `library_capsule_600x900.png`
  - `vertical_capsule_748x896.png`
  - `library_hero_3840x1240.png`
  - `library_logo_1280x720.png`
  - `page_background_1438x810.png` (isteğe bağlı)
- [ ] Kütüphane başlığı için 920 × 430 başlık görselini, kısayol için `desktop/icon.png` dosyasını önizle. Uygulama simgesini 184 × 184 JPG olarak ayrıca hazırla.
- [ ] [Kayıt rehberine](trailer/README.md) göre 39 saniyelik İngilizce MP4 dosyasını indir. İki damgayı, düşük ve yüksek doz seslerini ve finali kontrol et.
- [ ] [En az beş gerçek oyun görüntüsü](https://partner.steamgames.com/doc/store/assets/standard) yükle. 1920 × 1080 boyutundaki altı sahneyi son sürümle karşılaştır ve Türkçe ile İngilizce karşılıklarını eşleştir. [Oynanış fragmanını](https://partner.steamgames.com/doc/store/trailer) yükle, **Gameplay** olarak işaretle ve işlenince mağazada görünür olduğunu doğrula.
- [ ] [İçerik anketinde](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) genel içerik, yetişkin içeriği ve üretken yapay zekâ bölümlerini eksiksiz yanıtla. Oyuncuya sunulan görseller, metinler, çeviriler ve seslerde kullanılan üretim yöntemlerini doğru beyan et.
- [ ] **Store Presence** listesini tamamlayıp mağaza sayfasını incelemeye gönder. Onaydan sonra [Yakında sayfasını](https://partner.steamgames.com/doc/store/coming_soon) çıkıştan önce en az **iki hafta** herkese açık tut.

## 5. SteamPipe yüklemesini ve son kontrolü yap

- [ ] [SteamPipe şablonlarını](steampipe/README.md) SDK'ya kopyala. AppID, Windows DepotID, içerik klasörü ve başlatma yolunu ayarla. Önizlemede yalnızca `Border Control 2048.exe` bulunduğunu doğrula. Hazır olduğunda ayrı yükleme kopyasıyla gönder ve BuildID'yi kaydet.
- [ ] İnceleme sürümünü **default** dalına ata. Steam istemcisinden temiz kurulum ve güncelleme dene. Oyunu Steam’den aç, kayıtların korunduğunu ve mağazada belirtilen özelliklerin çalıştığını doğrula.
- [ ] Fiyatı, fragmanı ve [inceleme koşullarını](https://partner.steamgames.com/doc/store/review_process) son kez kontrol et. Mağaza başvurusundan sonra **Game Build** listesini tamamlayıp oyunu incelemeye gönder. [Çıkış öncesinde](https://partner.steamgames.com/doc/store/releasing) iki onayı ve bekleme sürelerini doğrula.
