# Border Control: 2048 · İngilizce oynanış fragmanı

**v1.2.2** · 54 saniye · 1920 × 1080 · 30 kare/sn · H.264 MP4 · AAC stereo 48 kHz

[MP4 dosyasını indir](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/download/v1.2.2/Border-Control-2048-1.2.2-1080p.mp4). İndirdiğin dosyayı [sürümdeki](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/tag/v1.2.2) SHA256SUMS.txt ile karşılaştırabilirsin. [Yayın iş akışındaki](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/publish-release.yml) geçici arşivin adı **Border-Control-2048-Trailer-1080p**. MP4 tarayıcı oyununa veya Windows uygulamasına eklenmez.

## Yeniden kaydetme

**Bulutta.** `v` ile başlayan sürüm etiketi gönderildiğinde Windows paketinden bağımsız bir iş akışı çalışır. Tekrar üretmek için yazma yetkisiyle GitHub Actions altında **Record gameplay trailer → Run workflow** seç. Kaynak olarak aynı sürümü kullan. İş akışı temiz bir Windows ortamında Chrome, Playwright Core ve FFmpeg kullanır. Elle başlatılan kayıt yalnızca geçici bir arşiv üretir.

**Yerelde.** Yalnızca fragman üretimi için Node.js 24, kurulu Google Chrome, Playwright Core ve `libx264` ile AAC destekli FFmpeg gerekir. FFmpeg sistem yolunda yoksa `FFMPEG_PATH` ile çalıştırılabilir dosyayı belirt. Oyunu çalıştırmak için bunlar gerekmez.

PowerShell'de temiz v1.2.2 kaynak klasöründen aşağıdaki komutları çalıştır. Buluttaki kayıt iş akışında olduğu gibi önce hızlı testi ve vardiya testini yap, ardından yayın denetimini çalıştır. Geçici araç klasörüne kurulum oyun dosyalarını değiştirmez.

```powershell
node scripts/smoke-test.cjs
if ($LASTEXITCODE) { throw 'Hızlı oyun testi başarısız.' }
node scripts/shift.test.cjs
if ($LASTEXITCODE) { throw 'Vardiya testleri başarısız.' }
node scripts/release-check.cjs
if ($LASTEXITCODE) { throw 'Yayın denetimi başarısız.' }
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
| 00:02 | İlk telsiz bülteni ve vardiyaya başlama |
| 00:04 | Mira'nın belgesi, Geiger taraması ve onay |
| 00:10 | Aras'ın süresi dolan belgesi ve ret |
| 00:13 | Bora'nın D-04 belgesine hatalı onay, ceza ve rapor |
| 00:18 | 2. gün Feride ve Kerem için 3,0 ve 2,9 mSv ölçümleri |
| 00:28 | Vardiya raporu ve üçüncü güne geçiş |
| 00:30 | Yavuz'un beyanı ile bölge kodunun karşılaştırılması |
| 00:34 | İnci için insani istisna ve ertesi sabah bunun telsize yansıması |
| 00:39 | 4. gün rüşvet teklifi ve onay |
| 00:43 | Kontrol masasındaki elektrik dalgalanması |
| 00:47 | 5. gün son başvuru |
| 00:51 | 27 doğru, 3 yanlış, 150 kredi ve **Under Watch** |

Betik beş gün boyunca 30 başvurunun tamamını fare ve klavyeyle oynar. Her vardiyada telsiz bültenini açar. Kurguda birinci ve dördüncü günlerin bültenleri yer alır. Kesilen bölümlerin sesi de atılır. Menü, belgeler, sayaçlar ve sonuçlar oyundan gelir. Chrome ekran görüntülerinde sistem imleci bulunmadığından kayıt katmanı fare konumunda bir ok gösterir. Oyun saati ve animasyonlar kare kare ilerletilir. Durağan anlarda aynı kare korunur. Kâğıdın rastgele açısı ve oyun seslerinin doğal çeşitliliği çekimler arasında değişebilir.

Başarım kazanıldığında karar düğmelerinin üstündeki şeritte üç saniyelik bir bildirim belirir. Kayıt betiği bildirim görünürken her kareyi ayrı yakalar. Kurguda kesilen bir sahnedeki bildirimin yalnızca bir bölümü görünebilir.

Fragman, oyunun Web Audio üzerinden çaldığı sesleri zamanlarıyla toplar. `audio/manifest.js` içindeki MP3 efektlerini ve masada etkin olan ortam sesi ile müzik döngülerini de kaydeder. Kısa efektlerin hızı, seviyesi ve tonu çekimler arasında küçük farklılıklar gösterebilir. Sesleri eklemeden önce oyun ve fragman için dağıtım izinlerini doğrula. Kayıtları değiştirdiğinde [ses kılavuzundaki](../../audio/README.md) hazırlık adımlarını uygula ve fragmanı yeniden çek.

## Teslim kontrolü

- Betik oyun sürümünü, en az bir görünür başarım bildirimini, `Under Watch` sonucunu, 30 kararı, 1.620 kareyi ve 25 tek seferlik sesi denetler. Masada etkin döngüler bu sayıya dahil değildir. Tarayıcı uyarısı ya da hatası varsa veya FFmpeg görüntü ve sesi baştan sona çözemezse kayıt başarısız olur.
- Oynatıcıda damga seslerinin görüntüyle eşleşmesini ve yüksek doz Geiger tıkırtısını kulakla kontrol et. Geiger tıklarının ortam sesi ve müzik altında kaybolmadığını dinle. Son miks için [Windows dinleme kontrolünü](../LAUNCH_CHECKLIST.md) de tamamla. FFprobe kuruluysa teknik özellikleri `ffprobe -hide_banner steam_store/trailer/gameplay_trailer_1080p.mp4` ile görebilirsin.
- [Valve'ın fragman kılavuzuna](https://partner.steamgames.com/doc/store/trailer) göre **Trailers** alanında İngilizce temel video olarak seç, **Gameplay** kategorisini kullan ve işlenmiş önizlemeyi kontrol et. Kayıt aracı Steam'e dosya göndermez.
