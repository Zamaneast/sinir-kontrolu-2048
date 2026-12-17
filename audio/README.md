# Sınır Kontrolü: 2048 — Ses kılavuzu

Oyunda hazır bir MP3 kaydı yok. Kâğıt, damga, Geiger sayacı ve sonuç tonları Web Audio ile üretilir. Oynamak için Node.js veya internet gerekmez. Ses düğmesi bütün efektleri birlikte açar ve kapatır. Duraklatınca ses de durur.

## Kayıt seçimi

Kayıtta konuşma, müzik veya belirgin arka plan gürültüsü olmamasına dikkat et. Özellikle damga ve Geiger seslerinde vuruş başa yakın olsun. Aşağıdaki arama ifadeleri bir efekt arşivinde uygun kayıt bulmaya yardımcı olur.

| Dosya | Olay | Arama ifadesi | Kullanılan en uzun bölüm |
| --- | --- | --- | --- |
| `paper.mp3` | Belge masaya gelir | paper slide on wooden desk | 800 ms |
| `stamp_approve.mp3` | Onay damgası vurulur | heavy rubber stamp on desk | 240 ms |
| `stamp_reject.mp3` | Ret damgası vurulur | dry metal stamp impact | 240 ms |
| `geiger_tick.mp3` | Sayaç tıklar | single Geiger counter click | 18 ms |
| `alarm_soft.mp3` | Hatalı karardan sonra kısa uyarı duyulur | soft warning buzzer short | 500 ms |

Geiger için tek bir tık seç. Oyun bu tıkı 680 ms içinde normal ölçümde 6 kez, yüksek dozda 22 kez çalar. Doğru kararın kısa sonuç tonu her zaman üretilir.

## Kaydı oyuna ekleme

1. Ticari kullanım ve dağıtım hakkı bulunan kayıtları seç. Kaynağı, lisansı ve gerekiyorsa eser sahibinin adını kaydet. Bu depoya yüklenen sesler ve üretilen `manifest.js` herkese açık olacağından lisansın kaydın bu şekilde paylaşımına izin verdiğini doğrula.
2. Her kaydı tercihen mono, 44,1 veya 48 kHz ve 128 kbit/sn MP3 olarak dışa aktar. Başındaki boşluğu kırp. Dosya başına sınır **256 KiB (262.144 bayt)** ve **4 saniye**. Oyun baştaki sessizliği ayıklar, sesi tek kanala indirir, tepe seviyesini ayarlar ve tabloda gösterilen süreyi aşan kuyruğu keser.
3. İstediğin dosyaları bu klasöre tam olarak tablodaki adlarla koy. Bir tanesi bile yeterlidir. Bilgisayarında Node.js varsa proje kökünde şu komutu çalıştır.

   ```sh
   node audio/prepare.cjs
   ```

4. `index.html` dosyasını yeniden aç. Bir vardiyaya gir, tarama yap, onay ve ret damgalarını dene. Ses kapalıyken efektlerin kesildiğini de kontrol et.

Her ekleme, değiştirme veya kaldırmadan sonra aynı komutu çalıştır. Web sürümü için güncel `audio/manifest.js` dosyasını da yayımla. Windows iş akışı manifesti paketleme sırasında çalışma kopyasındaki MP3 dosyalarından yeniden üretir. Kayıtları kaldırıp komutu tekrar çalıştırdığında oyun bütünüyle üretilen seslere döner.

## Dosyalar nasıl seçilir?

`prepare.cjs` yalnızca tabloda adı geçen dosyaları inceler. Eksik dosyaları atlar. Boyut sınırını aşan dosyalar, sembolik bağlantılar ve geçerli MP3 çerçeveleri içermeyen dosyalar için uyarı verir. Diğer kayıtları Base64 biçiminde `manifest.js` içine gömer. Bu sayede oyun yerel dosyadan açıldığında MP3 adreslerine ayrıca istek göndermez.

Oyun `audio/manifest.js` dosyasını `game.js` öncesinde yükler. `ENABLE_EXTERNAL_AUDIO` değeri otomatik belirlenir. Kayıt henüz hazır değilse, çözülemezse, 4 saniyeyi aşarsa veya çok sessizse ilgili efekt Web Audio ile üretilir. Bir sesin hatası diğer efektleri etkilemez. İlk oynatma için tarayıcı kullanıcı etkileşimi bekleyebilir.
