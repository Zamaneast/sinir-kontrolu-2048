# Sınır Kontrolü: 2048 — Ses kılavuzu

Oyunda hazır bir MP3 kaydı yok. Kâğıt, damga, Geiger sayacı ve sonuç tonları Web Audio ile üretilir. Oynamak için Node.js veya internet gerekmez. Ana menüde, masada ve Esc menüsünde ses düğmesine tıkla veya düğme odaktayken Enter ya da Boşluk tuşuna bas. Sesi açınca hafif bir tık duyarsın. Kapatınca çalan efektler hemen kesilir. Esc menüsündeki tık vardiyayı devam ettirmez.

## Hızlı Kurulum

1. Ticari kullanıma ve açık dağıtıma izin veren kayıtları seç. Aşağıdaki lisans notlarını kontrol et.
2. İstediğin kayıtları `audio/` klasörüne `paper.mp3`, `stamp_approve.mp3`, `stamp_reject.mp3`, `geiger_tick.mp3` veya `alarm_soft.mp3` adıyla koy.
3. Proje kökünde `node audio/prepare.cjs` çalıştır ve `index.html` dosyasını yeniden aç.
4. Eksik efektleri oyun kendisi üretir. Bir kayıt eklediğinde, değiştirdiğinde veya kaldırdığında aynı komutu tekrarla.

## Kayıt seçimi

Konuşma, müzik ve arka plan gürültüsü içermeyen kayıtlar seç. Tablodaki ideal süre, baştaki sessizliği çıkardıktan sonra duyulan bölümü gösterir. Dosya tepe seviyeleri, oyunun her efekt için kullandığı seviyeye en yakın tam dBFS değerleridir. Bunları dışa aktarırken hedef olarak kullan. Oyun kayıtları çalarken tepe seviyesini ayrıca ayarlar.

| Dosya | İdeal süre (sn) | Oynatma sınırı (sn) | Dosya tepe seviyesi (dBFS) | Envato araması | Freesound araması |
| --- | ---: | ---: | ---: | --- | --- |
| `paper.mp3` | 0,35 | 0,80 | −20 | paper slide on wooden desk | single paper sheet slide |
| `stamp_approve.mp3` | 0,18 | 0,24 | −10 | heavy rubber stamp on desk | office stamp thud |
| `stamp_reject.mp3` | 0,15 | 0,24 | −10 | dry metal stamp impact | mechanical stamp clack |
| `geiger_tick.mp3` | 0,012 | 0,018 | −18 | single Geiger counter click | geiger single tick |
| `alarm_soft.mp3` | 0,25 | 0,50 | −23 | soft warning buzzer short | low error beep |

Belge masaya gelirken kısa bir kâğıt sürtünmesi duyulur. Onay için tok, ret için metalik bir damga seç. Geiger kaydı tek tık içersin. Oyun bu tıkı 0,68 saniyede normal ölçümde 6 kez, yüksek dozda 22 kez çalar. Alarm yalnızca hatalı karardan sonra duyulur. Doğru kararın kısa sonuç tonu her zaman Web Audio ile üretilir.

## Lisans ve paylaşım

Bu depo herkese açık. MP3 dosyaları `manifest.js` içinden de çıkarılabilir. Kaynak dosyasının açıkça paylaşılmasına ve ticari kullanıma izin veren kayıtlar seç. Her kayıt için kaynak bağlantısını, eser sahibini, lisansını ve yaptığın değişiklikleri sakla.

- [Freesound lisans açıklamalarına](https://freesound.org/help/faq/) göre her sesin lisansını ayrı kontrol et. Öncelikle CC0 kayıtları ara. CC BY için gerekli atfı oyunun künyesine ve dağıtıma ekle. Ticari sürümde CC BY-NC kayıtlarını kullanma.
- [Envato Elements lisansı](https://help.elements.envato.com/hc/en-us/articles/360000628966-Envato-Elements-License) kaynak dosyalarıyla birlikte yeniden dağıtımı kısıtlar. Tablodaki aramaları ses örneği bulmak için kullan. Açık dağıtım için ayrıca izin almadıkça bu kayıtları veya onları içeren manifesti depoya yükleme.

## Kaydı oyuna ekleme

1. Başlangıçtaki boşluğu kırp. Özellikle damga ve Geiger seslerinde vuruş başa yakın olsun. Efektin doğal sönümünün tablodaki oynatma sınırına sığdığını kontrol et.
2. Her kaydı tercihen mono, 44,1 veya 48 kHz ve 128 kbit/sn MP3 olarak dışa aktar. Dosya başına sınır **256 KiB (262.144 bayt)** ve **4 saniye**. Oyun baştaki sessizliği ayıklar, sesi tek kanala indirir ve oynatma sınırını aşan bölümü keser.
3. İstediğin dosyaları bu klasöre tam olarak tablodaki adlarla koy. Bir tanesi bile yeterlidir. Bilgisayarında Node.js varsa proje kökünde şu komutu çalıştır.

   ```sh
   node audio/prepare.cjs
   ```

4. `index.html` dosyasını yeniden aç. Bir vardiyaya gir, tarama yap, onay ve ret damgalarını dene. Ses kapalıyken efektlerin kesildiğini de kontrol et.

Her ekleme, değiştirme veya kaldırmadan sonra aynı komutu çalıştır. Web sürümü için güncel `audio/manifest.js` dosyasını da yayımla. Windows iş akışı manifesti paketleme sırasında çalışma kopyasındaki MP3 dosyalarından yeniden üretir. Kayıtları kaldırıp komutu tekrar çalıştırdığında oyun bütünüyle üretilen seslere döner.

## Dosyalar nasıl seçilir?

`prepare.cjs` yalnızca tabloda adı geçen dosyaları inceler. Eksik dosyaları atlar. Boyut sınırını aşan dosyalar, sembolik bağlantılar ve geçerli MP3 çerçeveleri içermeyen dosyalar için uyarı verir. Diğer kayıtları Base64 biçiminde `manifest.js` içine gömer. Bu sayede oyun yerel dosyadan açıldığında MP3 adreslerine ayrıca istek göndermez.

Oyun `audio/manifest.js` dosyasını `game.js` öncesinde yükler. `ENABLE_EXTERNAL_AUDIO` değeri otomatik belirlenir. Kayıt henüz hazır değilse, çözülemezse, 4 saniyeyi aşarsa veya çok sessizse ilgili efekt Web Audio ile üretilir. Bir sesin hatası diğer efektleri etkilemez. İlk oynatma için tarayıcı kullanıcı etkileşimi bekleyebilir.
