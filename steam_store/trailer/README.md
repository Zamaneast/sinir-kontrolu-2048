# Border Control: 2048 · İngilizce oynanış fragmanı

**v0.7.0** · 39 saniye · 1920 × 1080 · 30 kare/sn · H.264 MP4 · AAC stereo 48 kHz

[Fragman kayıtlarını aç](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/record-trailer.yml). İlgili etiketin başarılı çalışmasında **Artifacts → Border-Control-2048-Trailer-1080p** seçeneğiyle arşivi indir. GitHub oturumu gerekebilir. MP4 dosyası Git geçmişine, tarayıcı oyununa veya Windows uygulamasına eklenmez.

## Yeniden kaydetme

**Bulutta.** `v` ile başlayan sürüm etiketi gönderildiğinde Windows paketinden bağımsız bir iş akışı çalışır. Tekrar üretmek için yazma yetkisiyle GitHub Actions altında **Record gameplay trailer → Run workflow** seç. Kaynak olarak aynı sürümü kullan. İş akışı temiz bir Windows ortamında Chrome, Playwright Core ve FFmpeg kullanır. Çıktı arşivi geçicidir. Sürüm için kalıcı bir kopya sakla.

**Yerelde.** Yalnızca fragman üretimi için Node.js 24, kurulu Google Chrome, Playwright Core ve `libx264` ile AAC destekli FFmpeg gerekir. FFmpeg sistem yolunda yoksa `FFMPEG_PATH` ile çalıştırılabilir dosyayı belirt. Oyunu çalıştırmak için bunlar gerekmez.

PowerShell'de temiz v0.7.0 kaynak klasöründen aşağıdaki komutları çalıştır. Geçici araç klasörüne kurulum oyun dosyalarını değiştirmez.

```powershell
$tools = Join-Path $env:TEMP 'border-2048-video-tools'
npm install --prefix "$tools" --no-audit --no-fund --ignore-scripts --no-save playwright-core@1.58.2
$env:NODE_PATH = Join-Path $tools 'node_modules'
node steam_store/record_trailer.cjs
```

Çıktı [bu klasöre](.) `gameplay_trailer_1080p.mp4` adıyla yazılır. Başarılı kayıt varsa yeni çıktı onun yerini alır. Çekim sırasında tarayıcı profiline, mikrofona ve masaüstü sesine erişim gerekmez. Oyun temiz ve çevrimdışı bir Chrome oturumunda açılır.

## Kurgu

| Zaman | Oyundan alınan sahne |
| --- | --- |
| 00:00 | İngilizce menüden vardiyaya giriş |
| 00:02 | Mira'nın belgesi, Geiger taraması ve onay |
| 00:08 | Aras'ın süresi dolan belgesi ve ret |
| 00:12 | Bora'nın D-04 belgesine hatalı onay, ceza ve rapor |
| 00:16 | 2. gün Feride ve Kerem için 3,0 ve 2,9 mSv ölçümleri |
| 00:26 | Sokağa çıkma yasağı haberi ve üçüncü güne geçiş |
| 00:28 | Yavuz'un beyanı ile bölge kodunun karşılaştırılması ve son başvuru |
| 00:36 | 16 doğru, 2 yanlış, 70 kredi ve **Under Watch** |

Betik 18 başvurunun tamamını fare ve klavyeyle oynar. Kesilen bölümlerin sesi de atılır. Menü, belgeler, sayaçlar ve sonuçlar oyundan gelir. Chrome ekran görüntülerinde sistem imleci bulunmadığından kayıt katmanı fare konumunda bir ok gösterir. Oyun saati ve animasyonlar kare kare ilerletilir. Durağan anlarda aynı kare korunur. Kâğıdın rastgele açısı ve oyun seslerinin doğal çeşitliliği çekimler arasında değişebilir.

Fragman oyunun Web Audio örneklerini zamanlarıyla toplar. Harici müzik kullanılmaz. Bu sürüm, lisanslı kayıtların yanlışlıkla fragmana eklenmesini önlemek için dolu bir `audio/manifest.js` ile çalışmayı durdurur. Orijinal sesler için v0.7.0 etiketinin temiz bir kopyasını kullan.

## Teslim kontrolü

- Betik `Under Watch` sonucunu, 18 kararı, 1.170 kareyi, 17 ses kaynağını, tarayıcı uyarılarını ve FFmpeg ile görüntü ve sesin baştan sona çözülebildiğini denetler.
- Oynatıcıda damga seslerinin görüntüyle eşleşmesini ve yüksek doz Geiger tıkırtısını kontrol et. FFprobe kuruluysa teknik özellikleri `ffprobe -hide_banner steam_store/trailer/gameplay_trailer_1080p.mp4` ile görebilirsin.
- [Valve'ın fragman kılavuzuna](https://partner.steamgames.com/doc/store/trailer) göre **Trailers** alanında İngilizce temel video olarak seç, **Gameplay** kategorisini kullan ve işlenmiş önizlemeyi kontrol et. Kayıt aracı Steam'e dosya göndermez.
