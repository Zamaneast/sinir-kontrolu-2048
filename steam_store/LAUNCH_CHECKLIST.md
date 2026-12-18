# Sınır Kontrolü: 2048 · Yayın kontrol listesi

**v1.2.2 · Windows x64**

Kontrol listesini son paketle karşılaştır. Her kutuyu yalnız ilgili işlem tamamlandığında işaretle. Steam mağaza yayını henüz yapılmadı. [Oyuncu desteğini](SUPPORT_FAQ.md) iki dilde gözden geçir.

## Yayın Öncesi Son 5 Kontrol

- [ ] **Açık — Manuel** · [Ses-Karsilastirmasi.mp3](Ses-Karsilastirmasi.mp3) kaydını 24 saniye kulakla dinle. İlk 12 saniye v1.1.1, son 12 saniye v1.2.0. Son miksi kulaklık ve hoparlörle kontrol et.
- [ ] **Açık — Manuel** · İmzasız EXE’nin SHA-256 değerini doğrula. Düşük donanımlı fiziksel Windows 10/11 x64 cihazlarda açılışı ve kayıt aktarımını dene. SmartScreen uyarılarını kaydet.
- [ ] **Açık — Manuel** · Gerçek kontrolcüyle Steam Input klavye eşlemesini, iki dilde Tab ve Esc odağını, 960 × 540 ve 1280 × 720’de iki modun raporlarını dene.
- [ ] **Açık — Manuel** · Steamworks hesabı, Steam Direct ödemesi, mağaza metinleri, görseller, içerik beyanı ve destek bilgilerini doğrula. Mağaza sayfasını incelemeye gönder.
- [ ] **Açık — Manuel** · SteamPipe önizlemesini kontrol et, paketi yükleyip Steam’de dene ve derlemeyi incelemeye gönder. Yayın için onayları ve bekleme sürelerini kontrol et.

### Yerel doğrulama

Kaynak klasöründe Node.js 24 ile `node scripts/smoke-test.cjs` çalıştır. Bu hızlı test ek paket gerektirmez. Ardından `node scripts/shift.test.cjs`, `node scripts/release-check.cjs` ve `node scripts/distribution-check.test.cjs` çalıştır. Dört komut da 0 koduyla bitmeli. Windows, fragman ve GitHub yayın iş akışları aynı kontrolleri yapar. Manuel kontrollerin sonuçlarını ayrıca kaydet.

- [ ] **Sesi dene.** Başlıkta, masada ve Esc menüsünde Tab ile ses düğmesine gel. Enter ve Boşluk tuşlarını iki dilde de dene. Sesi açarken tek bir tık duyulmalı. Düğmenin adı ve basılı durumu değişmeli. Duraklatılmış vardiya beklemeye devam etmeli.
- [ ] **Fareyi bırakıp klavyeyi dene.** Tab ve Shift+Tab ile menülerde dolaş. Enter ve Boşluk yalnız seçili düğmeyi çalıştırmalı. Masada T ile tara, Enter veya A ile onayla, R, Backspace veya D ile reddet. Sol ve sağ okları da dene. Basılı tutulan tuş veya damga sırasındaki ikinci basış yeni karar vermemeli. Esc odağı **Devam Et** düğmesine taşımalı. Dönünce önceki odak görünmeli.
- [ ] **Açık — Manuel** · Gerçek kontrolcüyle Steam Input düzenini dene. [Steam Input eşlemesi](../README.md#steam-input-ile-örnek-tuş-eşlemesi) klavye komutlarını kullanır. Yerel Gamepad API desteği yok. Yalnız bu eşlemeye dayanarak Steamworks’te tam veya kısmi kontrolcü desteği işaretleme.

## 1. İmzasız Windows EXE’sini fiziksel, düşük donanımlı cihazda dene

- [ ] **Dosyayı doğrula.** [GitHub sürümünden](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/tag/v1.2.2) `Border-Control-2048-1.2.2-Windows-x64.zip` ve `SHA256SUMS.txt` dosyalarını indir. PowerShell’de `Get-FileHash` ile önce arşivi, sonra çıkarılan EXE’yi ve manifesti listedeki SHA-256 değerleriyle karşılaştır. Eşleşmezse dur.
- [ ] **Açık — Manuel** · **İlk açılışı dene.** Düşük donanımlı fiziksel Windows 10 ve 11 x64 cihazlarda imzasız `Border Control 2048.exe` dosyasını ayrı test profiliyle aç. [SmartScreen](https://learn.microsoft.com/windows/apps/package-and-deploy/smartscreen-reputation) uyarısı çıkarsa metni ve sürümü kaydet. Uyarıyı atlama veya korumayı kapatma. Engellenen cihazda testi durdur ve imzalı paketle yeniden dene.
- [ ] **Açık — Manuel** · **Performansı ölç.** Test tarihini, EXE’nin SHA-256 değerini, Windows sürümünü, işlemciyi, grafik birimini ve RAM’i kaydet. 1280 × 720 ve 1920 × 1080'de soğuk açılış süresini, en yüksek bellek ve disk kullanımını ölç. Vardiya geçişlerinde takılma, ses kesilmesi veya gecikme varsa adımlarını yaz. [Gereksinim tahminlerini](STEAM_LISTING.md) gerçek sonuçlarla güncelle.
- [ ] **Bir vardiyayı tamamla.** Beş günde 30 başvuruyu incele. Her sabah telsiz bültenini Enter ile veya tek tıkla geç. Kısa paraziti, taramayı, iki damgayı ve günlük 20 kredi giderini doğrula. [Hatasız karar dizileriyle](../README.md#hızlı-doğrulama) 40, 80, 120, 160 ve 200 kredi ile Örnek Memur rütbesini bekle. Türkçe ve İngilizce ipuçlarını, sesi, Esc ve tam ekranı dene. Dördüncü gün ışık 1,3 saniye hafifçe dalgalanmalı. Azaltılmış harekette yalnız sabit ton değişimini görmelisin.
- [ ] **Kaydı geri yükle.** İkinci bir vardiyada bir karardan sonra uygulamayı kapatıp aç. Devam Et ile sıradaki belgeyi, bakiyeyi ve dil tercihini kontrol et. Sıfırla ile ilk güne dön. İlk gün iki yanlış ve dört doğru kararla −10 kredi, iflas ve yeniden başlatmayı doğrula. Varsa eski üçüncü gün kaydından dördüncü güne geç. Bilinmeyen geçmiş seçimlere sonuç atanmamalı.

### Hava ve Sonsuz Nöbet

- [ ] İki modda da 100 hava puanıyla başla. Hatalı onayda 25 puan düşmeli, hatalı rette hava aynı kalmalı. Her sabah 10 puan eklenmeli. Üst sınır 100. Gösterge 50 ve altında kehribar rengine, 25 ve altında kırmızıya dönmeli. Her iki çözünürlükte kritik uyarının rakamlarını ve etiketini oku. Renk dışında yüzde değeri de görünmeli.
- [ ] Her iki dilde ve iki modda 960 × 540 ve 1280 × 720’de günlük raporları ve sonuç ekranlarını aç. KR, HAVA, doğru ve yanlış sayıları kesilmeden okunmalı. Hikâyede ilk gün yalnız ikinci başvuruyu yanlış onayla. Sonraki günleri hatasız geçir. Raporlarda sırayla `75% → 85% (+10%)`, `85% → 95% (+10%)` ve `95% → 100% (+5%)` görünmeli. HAVA %100 iken artış satırı gizlenmeli.
- [ ] Hikâyede ilk günü hatasız geçir. İkinci gün altı başvuruyu da onayla. Üçüncü güne 35 hava puanıyla başla ve ilk iki başvuruyu onayla. **Sığınak Kirlendi / Bunker Contaminated** sonucu hemen açılmalı ve sicile bir kez eklenmeli.
- [ ] Ana menüden ve beş günlük finalden **Sonsuz Nöbet**’e gir. Günde altı kişiyi incele. 30 kişi bitmeden sıra tekrarlanmamalı. Kademeli kuralları ve 20 kredilik günlük gideri kontrol et. Dördüncü gün sınır 2,9 mSv olmalı. Her gün 0,1 mSv düşüp 2,0 mSv’de sabitlenmeli. Kasa eksiye veya hava sıfıra indiği anda nöbet bitmeli. Bu modda başarım açılmamalı.
- [ ] Sabah bültenindeki **Doz Sınırı** ile kitapçığı karşılaştır. İlk gün **Yok**, ikinci ve üçüncü gün 3,0 mSv olmalı. Gün sonunda **Yarın Sınır** değerinin ertesi sabah doğru devredildiğini doğrula. İflas veya kirlenme raporunda son günün sınırını bekle. **En İyi Gün** ve **En Çok Doğru** iki ekranda da doğru görünmeli. Türkçe ve İngilizceyi kontrol et.
- [ ] Menüye dön, iki kaydı ayrı ayrı sürdür. Esc menüsünden birini sıfırlayıp diğerinin ilerlemesini ve Sonsuz Nöbet rekorlarını doğrula. Sicilde ∞ işaretini ve uygulamayı yeniden açınca en iyi gün ile doğru karar sayısını kontrol et.

### Yerel başarımlar ve geçmiş

- [ ] **Paneli dene.** Başlık ve Esc menülerinden **Başarımlar (X/8)** panelini aç. [Sekiz tanımı](ACHIEVEMENTS.json) iki dilde karşılaştır. Enter ve Boşluk ile düğmeleri etkinleştir. Bildirimler alt durum şeridinde sırayla üçer saniye görünmeli. Kitapçık, karar gerekçesi ve düğmeler okunur kalmalı. Hareketi azaltma ayarını da dene.
- [ ] **Arşivi doğrula.** Altı vardiya bitir. **Son 5 Vardiya** sekmesinde yalnızca son beş kaydın tarih, gün, kasa, doğru ve yanlış sayıları, rüşvet durumu ve rütbesini kontrol et. Normal sıfırlama ve uygulamayı yeniden açma arşivi korumalı.
- [ ] **Kayıt aktarımını ve silmeyi sına.** Ayrı bir test profilinde v0.2–1.2.1 kayıtlarının aktarımını dene. Hava alanı eksikse ilk değer 100 olmalı. Mevcut hava değeri ve iki modun kayıtları korunmalı. Eski kayıtta tarama kanıtı yoksa **Geiger Gözcüsü** açılmamalı. Yeni oyunda yüksek dozu ölçüp reddederek başarımı doğrula. Panelde **Tüm Verileri ve Başarımları Sil** seçeneğinden önce vazgeç, ardından yeniden açıp onayla. İki kayıt ve rekorlar silinmeli. Yalnız dil ve ses tercihleri kalmalı.
- [ ] **JSON yedeğini sına.** Ana menüden ve Esc üzerinden Nöbetçi Sicili’ni aç. Kaydı dışa aktar. Dosyanın indiğini ve dosya seçicinin açıldığını hem tarayıcıda hem Windows paketinde doğrula. Farklı bir test profilinde önce iptal et, sonra onayla. Ana menüye dönüşü, iki modu, rekorları, başarımları, son beş vardiyayı ve ses tercihini karşılaştır.
- [ ] **Kayıt hatalarını sına.** Geçersiz JSON ve 64 KiB’ı aşan dosya mevcut veriyi değiştirmemeli. Depolama engeli, dolu kota ve bozuk yerel kayıtta iki dilde uyarı görünmeli. Oyun bellekte sürerken sekmeyi yenilemeden yedek alabilmelisin.

**Ek senaryolar** · İnsani istisnayı onaylayınca 15 kredi ceza alıp ertesi sabah olumlu haber aldığını doğrula. Rüşveti kabul edince kasa 10 kredi artmalı, yanlış sayısı yükselmeli ve disiplin notu düşmeli. Vardiya notunu kontrol et. Hava tükenmeden 30 kararda üç yanlış ve rüşvet yoksa Örnek Memur, rüşvet varsa Şüpheli Nöbetçi, dört yanlışta Sınır İhlali bekle.

## 2. Ses seviyelerini ölç ve son miksi kulakla kontrol et

- [ ] **Ölçümleri kaydet.** [Kaynak ölçümlerini](../audio/LICENSES.md) son oyunun çıkışıyla ayrı değerlendir. Aynı çıkış ayarında masadaki ortam sesi, müzik ve kısa efektler birlikte çalarken HAVA 100, 50 ve 25 için tepe seviyesini ve ortalama düzeyi ölç. Ölçüm aracını, birimi, örnek süresini ve varsa kırpılmayı kaydet.
- [ ] **Açık — Manuel** · **Son miksi kulakla dinle.** Fiziksel Windows cihazında aynı EXE’yi önce kulaklıkla, sonra hoparlörle dene. İlk gün üst üste beş onay ver. Dördüncü onayda HAVA 50’ye, beşincide 25’e iner. Her eşikte karar öncesi ve sonrası birkaç saniye dinle. Uğultunun tonu koyulaşmalı ve müzik yavaşça geri çekilmeli. Kâğıt, telsiz, iki damga ve düşük/yüksek doz tıkırtıları ayırt edilebilmeli.
- [ ] **Kesintileri ara.** Masada 100 saniyeden uzun bekleyerek her iki döngünün birleşimlerini dinle. Esc ile duraklat, geri dön ve sesi kapatıp aç. Patlama, ani seviye sıçraması, bozulma veya istenmeyen kesinti varsa cihazı ve adımı kaydet. İki dinleme sonucunu da tarihle birlikte yaz.
- [ ] **Kısa efektleri karşılaştır.** Ardışık belgeleri, onay ve ret damgalarını, iki bültenin parazitini ve düşük/yüksek doz taramalarını dinle. Küçük değişiklikler ve oda yansımaları Geiger tıklarını maskelememeli. Sesi kapatınca ve duraklatınca geride yankı kalmamalı. Ağ bağlantısı olmadan aynı denemeyi yap.

### Ses kaynaklarını doğrula

- [ ] Ticari kullanıma ve dağıtıma izin veren kayıtların kaynağını, lisansını ve gerekli atıfları sakla. MP3 ve gömülü veriyi açık depoda paylaşma hakkını ayrıca doğrula.
- [ ] [Ses kılavuzuna](../audio/README.md) göre `audio/` klasöründeki dört kısa efekt (`paper.mp3`, `stamp.mp3`, `geiger.mp3`, `radio.mp3`) ve iki döngü (`ambience.mp3`, `music.mp3`) için [kaynak beyanını](../audio/LICENSES.md) ve SHA-256 değerlerini kontrol et. Kısa efektler en fazla 256 KiB ve 4 saniye olmalı. Ortam sesi 20–45 saniye ve en fazla 2 MiB, müzik 60–120 saniye ve en fazla 5 MiB olmalı.
- [ ] Ses kaynakları değiştiyse önce beyanı ve özetleri güncelle. Sonra proje kökünde `node audio/prepare.cjs`, `node scripts/build-release-bundle.cjs` ve `node scripts/release-check.cjs` çalıştır. `RELEASE_MANIFEST.json` içindeki dosyaları seçtiğin kayıtlarla karşılaştır. Çıktıdaki üst sınır eski efekt adlarını da içerir. Bu sürümde altı etkin kayıt bekle. Masada iki döngüyü, tek seferlik efektleri, sessiz modu ve eksik efektler için Web Audio yedeğini dene. Web için `audio/manifest.js` dosyasını güncelle. Windows derlemesinde aynı MP3 kaynakları bulunmalı. Yeni EXE ile ilk bölümdeki testleri tekrarla.

## 3. Steamworks hesabını ve uygulamayı hazırla

- [ ] **Açık — Manuel** · [Steamworks geliştirici kaydını](https://partner.steamgames.com/doc/gettingstarted/onboarding) tamamla. Sözleşmeleri, kimlik ve banka bilgilerini kontrol et. [Vergi görüşmesinde](https://partner.steamgames.com/doc/finance/taxfaq) kişi veya kuruluş statüne ve vergi ikametine göre istenen formu doldur. W-8BEN yalnızca uygun durumlarda kullanılır.
- [ ] **Açık — Manuel** · Uygulama başına [100 ABD doları Steam Direct ücretini](https://partner.steamgames.com/doc/gettingstarted/appfee) veya yerel karşılığını ve varsa vergileri hesaba kat. Ödemeden sonra uygulamayı oluştur ve AppID’yi kaydet. [İlk oyunlar için](https://partner.steamgames.com/steamdirect) ödeme ile çıkış arasındaki güncel bekleme süresini kontrol et.

## 4. Mağazayı ve inceleme materyallerini hazırla

- [ ] **Açık — Manuel** · [STEAM_LISTING.md](STEAM_LISTING.md) içindeki Türkçe ve İngilizce adları ve açıklamaları ilgili dil alanlarına aktar. Etiketleri, dil desteğini, gerçek geliştirici ve yayıncı bilgilerini, sistem gereksinimlerini, çıkış tarihini ve fiyatları doğrula. Başarımlar yerel olduğu için Steam Başarımları özelliğini işaretleme.
- [ ] `steam_store/capsules/` altındaki dosyaları [ilgili görsel alanlarına](https://partner.steamgames.com/doc/store/assets) yükle. Logo ve panoramayı ayrı katmanlarda tut.
  - `header_capsule_920x430.png`
  - `small_capsule_462x174.png`
  - `main_capsule_1232x706.png`
  - `library_capsule_600x900.png`
  - `vertical_capsule_748x896.png`
  - `library_hero_3840x1240.png`
  - `library_logo_1280x720.png`
  - `page_background_1438x810.png` (isteğe bağlı)
- [x] Uygulama simgesi [184 × 184 JPG](capsules/client_icon_184x184.jpg) ve ek kısayol simgesi [128 × 128 PNG](capsules/shortcut_icon_128x128.png) hazır.
- [ ] [Steamworks simge alanlarında](https://partner.steamgames.com/doc/store/assets/community) uygulama için 184 × 184 JPG, kısayol için [256 × 256 PNG](../desktop/icon.png) kullan. Kütüphane başlığını 920 × 430 boyutunda önizle.
- [ ] [Kayıt rehberine](trailer/README.md) göre 54 saniyelik İngilizce MP4 dosyasını indir. Telsiz parazitini, iki damgayı, düşük ve yüksek doz seslerini, ışık dalgalanmasını ve finali kontrol et. Fragmanın sonunda 27 doğru, 3 yanlış, 150 kredi ve **Under Watch** görünmeli.
- [ ] [En az beş gerçek oyun görüntüsü](https://partner.steamgames.com/doc/store/assets/standard) yükle. 1920 × 1080 boyutundaki oynanış sahnelerini son sürümle karşılaştır ve Türkçe ile İngilizce karşılıklarını eşleştir. [Oynanış fragmanını](https://partner.steamgames.com/doc/store/trailer) yükle, **Gameplay** olarak işaretle ve işlenince mağazada görünür olduğunu doğrula.
- [ ] [İnceleme ve lisans notlarını](COMPLIANCE_NOTES.md) son yapıyla karşılaştır. [İçerik anketinde](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) genel içerik, yetişkin içeriği ve üretken yapay zekâ bölümlerini eksiksiz yanıtla.
- [ ] **Store Presence** listesini tamamlayıp mağaza sayfasını incelemeye gönder. Onaydan sonra [Yakında sayfasını](https://partner.steamgames.com/doc/store/coming_soon) çıkıştan önce en az **iki hafta** herkese açık tut.

## 5. SteamPipe yüklemesini ve son kontrolü yap

- [ ] **Açık — Manuel** · [SteamPipe şablonlarını](steampipe/README.md) SDK'ya kopyala. AppID, Windows DepotID, içerik klasörü ve başlatma yolunu ayarla. Önizlemede yalnızca `Border Control 2048.exe` bulunduğunu doğrula. Hazır olduğunda ayrı yükleme kopyasıyla gönder ve BuildID'yi kaydet.
- [ ] **Açık — Manuel** · İnceleme sürümünü **default** dalına ata. Steam istemcisinden temiz kurulum ve güncelleme dene. Oyunu Steam’den aç, kayıtların korunduğunu ve mağazada belirtilen özelliklerin çalıştığını doğrula.
- [ ] **Açık — Manuel** · Fiyatı, fragmanı ve [inceleme koşullarını](https://partner.steamgames.com/doc/store/review_process) son kez kontrol et. Mağaza başvurusundan sonra **Game Build** listesini tamamlayıp oyunu incelemeye gönder. [Çıkış öncesinde](https://partner.steamgames.com/doc/store/releasing) iki onayı ve bekleme sürelerini doğrula.
