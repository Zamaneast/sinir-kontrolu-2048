# Sınır Kontrolü: 2048 — Ses kılavuzu

**v1.2.2** · Bu sürüm dört kısa efekt ve iki stereo döngü içerir. [Ses kaynakları ve ölçümler](LICENSES.md) dosyasında altı MP3’ün üretim bilgilerini ve SHA-256 değerlerini bulabilirsin.

[Ses-Karsilastirmasi.mp3](../steam_store/Ses-Karsilastirmasi.mp3) 24 saniyelik bir dinleme örneğidir. İlk 12 saniye v1.1.1, son 12 saniye v1.2.0. Bu sürüm v1.2.0 seslerini korur. Karşılaştırma kaydını `steam_store/` altında tut. Oyun yalnız `audio/` altındaki altı özgün MP3’ü kullanır.

Oyun, kullanılabilen yerel MP3 kayıtlarını Web Audio ile çalar. Kâğıt, damga, Geiger sayacı, telsiz ve sonuç tonları için kayıtsız da çalışabilen sesler vardır. Oynamak için Node.js veya internet gerekmez.

Ana menüde, masada ve Esc menüsünde ses düğmesine tıkla veya düğme odaktayken Enter ya da Boşluk tuşuna bas. Sesi açınca hafif bir tık duyarsın. Kapatınca efektler ve arka plan hemen kesilir. Esc menüsündeki tık vardiyayı devam ettirmez.

## Masadaki sesler

Kâğıt, damga, Geiger ve telsiz efektleri her çalındığında oynatma hızı ±%4, seviye ±0,8 dB ve filtre frekansı ±%8 aralığında değişir. Oyun, kısa seslerin üstüne yerel olarak ürettiği ayrıntıları ekler.

Bu dört efekt ortak bir oda tepkisi kullanır. Sol kanala 11 ve 47 ms, sağ kanala 17 ve 32 ms sonra ulaşan erken yansımaların toplam katkısı kanal başına %12’dir. Müzik ve ortam sesi bu yansımalara girmez. Oyun hiçbir harici ses hizmetine bağlanmaz.

## Hızlı Kurulum

1. Ticari kullanıma ve açık dağıtıma izin veren kayıtları seç. Aşağıdaki lisans notlarını kontrol et.
2. `audio/` klasörüne ihtiyacına göre `paper.mp3`, `stamp.mp3`, `geiger.mp3`, `radio.mp3`, `ambience.mp3` ve `music.mp3` ekle. Önceki dosya adları da desteklenir.
3. Proje kökünde `node audio/prepare.cjs` çalıştır ve `index.html` dosyasını yeniden aç.
4. Bir kayıt eklediğinde, değiştirdiğinde veya kaldırdığında aynı komutu tekrarla. Yeni kaynak veya değişen dosya için `audio/LICENSES.md` içindeki açıklamayı ve SHA-256 değerini güncelle. Yayın için ardından `node scripts/build-release-bundle.cjs` ve `node scripts/release-check.cjs` çalıştır.

## Kayıt seçimi

Kısa efektler için konuşma, müzik ve arka plan gürültüsü içermeyen kayıtlar seç. Tablodaki ideal süre, baştaki sessizliği çıkardıktan sonra duyulan bölümü gösterir. Oyun, kayıtları yüklerken tepe seviyelerini ayrı ayrı ayarlar. Tablodaki seviyeler değişken oynatma, ek katmanlar ve yansımalardan önceki değerlerdir.

| Dosya | İdeal süre (sn) | Oynatma sınırı (sn) | Başlangıç tepe düzeyi (dBFS) | Envato araması | Freesound araması |
| --- | ---: | ---: | ---: | --- | --- |
| `paper.mp3` | 0,54 | 0,80 | −17,4 | paper slide on wooden desk | single paper sheet slide |
| `stamp.mp3` | 0,45 | 0,60 | −10 | rubber stamp office | single stamp impact |
| `geiger.mp3` | 0,012 | 0,018 | −19,7 | Geiger counter single click | single Geiger pulse |
| `radio.mp3` | 1,00 | 1,50 | −16,8 | short radio static | radio squelch |
| `stamp_approve.mp3` | 0,18 | 0,24 | −10 | heavy rubber stamp on desk | office stamp thud |
| `stamp_reject.mp3` | 0,15 | 0,24 | −10 | dry metal stamp impact | mechanical stamp clack |
| `geiger_tick.mp3` | 0,012 | 0,018 | −19,7 | single Geiger counter click | geiger single tick |
| `alarm_soft.mp3` | 0,25 | 0,50 | −23 | soft warning buzzer short | low error beep |

Belge masaya gelirken kâğıt sesi, bülten açılırken telsiz paraziti duyulur. Onayda `stamp_approve.mp3`, rette `stamp_reject.mp3` önceliklidir. İlgili kayıt yoksa iki işlem de `stamp.mp3` dosyasını kullanır. Geiger kaydı tek tık içersin. `geiger_tick.mp3` varsa oyun bunu, yoksa `geiger.mp3` dosyasını seçer. Oyun bu tıkı 0,68 saniyede normal ölçümde 6 kez, yüksek dozda 22 kez çalar. Alarm yalnızca hatalı karardan sonra duyulur. Doğru kararın sonuç tonu ve ses açma tıkı her zaman Web Audio ile üretilir.

## Döngüler

| Dosya | Süre | En büyük dosya | Oyundaki yaklaşık tepe |
| --- | --- | --- | --- |
| `ambience.mp3` | 20–45 saniye | 2 MiB | −31,7 dBFS |
| `music.mp3` | 60–120 saniye | 5 MiB | −30,2 dBFS |

Ortam sesi ve müzik yalnızca kontrol masasında çalar. Bir dosya eksikse ilgili katman sessiz kalır. Esc sırasında döngüler duraklar, masaya dönünce sürer. Rapor ve final açıldığında kapanırlar. Döngüleri başı ve sonu birbirine uyacak şekilde hazırla. Geçişte tık olmaması için oyun iki uca da 3 ms yumuşatma uygular.

HAVA azalırken sığınak uğultusuna uygulanan alçak geçiren filtrenin kesim frekansı düşer. Böylece ortam sesi koyulaşır. İki döngünün kazancı da önceki sürümdeki gibi kademeli değişir.

| HAVA | Ortam filtresi | Ortam kazancı | Müzik kazancı |
| --- | ---: | ---: | ---: |
| 51–100 | 9.500 Hz | Normal | Normal |
| 26–50 | 780 Hz | +%12 | −%12 |
| 1–25 | 390 Hz | +%24 | −%24 |

Hava toparlandığında geçiş tersine işler. Kazanç ve filtre değişiminin %95’i yaklaşık 1,2 saniyede tamamlanır. HAVA kısa efektlerin seviyesini belirlemez.

36 ve 96 saniyelik iki döngü 288 saniyede yeniden aynı noktaya gelir. [Kaynak dosyaların ölçümleri](LICENSES.md) işlenmemiş MP3’lere aittir. Son miksi değerlendirirken aynı çıkış ayarında HAVA 100, 50 ve 25 seviyelerini karşılaştır. Hoparlör ve kulaklıkla dinleme için [yayın kontrol listesini](../steam_store/LAUNCH_CHECKLIST.md) kullan.

## Lisans ve paylaşım

Bu depo herkese açık. MP3 dosyaları `manifest.js` içinden de çıkarılabilir. Kaynak dosyasının açıkça paylaşılmasına ve ticari kullanıma izin veren kayıtlar seç. Her kayıt için kaynak bağlantısını, eser sahibini, lisansını ve yaptığın değişiklikleri sakla.

- [Freesound lisans açıklamalarına](https://freesound.org/help/faq/) göre her sesin lisansını ayrı kontrol et. Öncelikle CC0 kayıtları ara. CC BY için gerekli atfı oyunun künyesine ve dağıtıma ekle. Ticari sürümde CC BY-NC kayıtlarını kullanma.
- [Envato Elements lisansı](https://help.elements.envato.com/hc/en-us/articles/360000628966-Envato-Elements-License) kaynak dosyalarıyla birlikte yeniden dağıtımı kısıtlar. Tablodaki aramaları ses örneği bulmak için kullan. Açık dağıtım için ayrıca izin almadıkça bu kayıtları veya onları içeren manifesti depoya yükleme.

## Kaydı oyuna ekleme

1. Başlangıçtaki boşluğu kırp. Özellikle damga ve Geiger seslerinde vuruş başa yakın olsun. Efektin doğal sönümünün tablodaki oynatma sınırına sığdığını kontrol et.
2. MP3 kayıtlarını 44,1 veya 48 kHz, en fazla 320 kbit/sn olarak dışa aktar. Kısa efektlerde dosya başına sınır **256 KiB (262.144 bayt)** ve **4 saniye**. Döngüler için yukarıdaki sınırlar geçerlidir. Oyun sesleri 24 kHz’de işler. Kısa efektleri tek kanala indirir, baştaki sessizliği ayıklar ve oynatma sınırını aşan bölümü keser. Oyun ve fragman, stereo ortam ve müzik kayıtlarının sol ve sağ kanallarını korur.
3. İstediğin dosyaları bu klasöre tam olarak tablodaki adlarla koy. Bir tanesi bile yeterlidir. Bilgisayarında Node.js varsa proje kökünde şu komutu çalıştır.

   ```sh
   node audio/prepare.cjs
   ```

4. `index.html` dosyasını yeniden aç. Bir vardiyaya gir, tarama yap, onay ve ret damgalarını dene. Ses kapalıyken efektlerin kesildiğini de kontrol et.

Her ekleme, değiştirme veya kaldırmadan sonra aynı komutu çalıştır. Beyan tablosunda dosya adı ve son sütundaki 64 haneli SHA-256 değeri ters tırnak içinde olmalı. Yayın denetimi etkin kayıtları beyanla karşılaştırır. Web sürümü için güncel `audio/manifest.js` dosyasını da yayımla. Windows iş akışı manifesti paketleme sırasında çalışma kopyasındaki MP3 dosyalarından yeniden üretir. Kayıtları kaldırıp komutu tekrar çalıştırdığında oyun bütünüyle üretilen seslere döner.

## Dosyalar nasıl seçilir?

`prepare.cjs` yalnızca tablolardaki dosya adlarını inceler. Eksik dosyaları atlar. Boyut veya süre sınırını aşan dosyalar, sembolik bağlantılar ve geçerli MP3 çerçeveleri içermeyen dosyalar için uyarı verir. Diğer kayıtları Base64 biçiminde `manifest.js` içine gömer. Bu sayede oyun yerel dosyadan açıldığında MP3 adreslerine ayrıca istek göndermez.

Oyun `audio/manifest.js` dosyasını `game.js` öncesinde yükler. `ENABLE_EXTERNAL_AUDIO` değeri otomatik belirlenir. Kısa kayıt henüz hazır değilse, çözülemezse veya çok sessizse oyun yedek sesi üretir. Bir sesin hatası diğer efektleri etkilemez. İlk oynatma için tarayıcı kullanıcı etkileşimi bekleyebilir.

Fragman betiği de aynı sesleri kaydeder. Yayımlamadan önce lisansın oyun, açık kaynak dosyaları ve tanıtım videosunda dağıtıma izin verdiğini kontrol et.
