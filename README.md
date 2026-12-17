# Sınır Kontrolü: 2048 / Border Control: 2048

[Oyunu tarayıcıda aç](https://zamaneast.github.io/sinir-kontrolu-2048/) · [Destek / Support](steam_store/SUPPORT_FAQ.md) · [Basın kiti / Press kit](steam_store/PRESS_KIT.md) · [GitHub deposu](https://github.com/Zamaneast/sinir-kontrolu-2048)

**v1.0.2** · Kuzey Sığınağı, Kapı 07. Dışarıda hava her gün biraz daha soğuyor. 17–21 Aralık 2048 boyunca 30 kişinin belgesini denetle. Bazı kararlarının sonucunu ertesi sabah telsizden öğreneceksin. Kural kitapçığını her sabah yeniden oku. Tek ihlal, başvuruyu reddetmek için yeterli.

## English quick start

[Play in your browser](https://zamaneast.github.io/sinir-kontrolu-2048/) or extract the source ZIP and open `index.html`. Press **TR / EN** on the title screen to switch to English. Select **Start** for five days at Gate 07. Read each morning’s radio bulletin, then press **Enter** or click **Begin Shift**. Check six permits a day against the rulebook. Watch the hints below the desk. Your decisions can change the next bulletin, and a bribe can cost you the top rank. Press **T** to scan, **A** or **←** to approve, **D** or **→** to reject. Press **Esc** to pause, change language or sound, toggle full screen or start over. Use **Enter** or **Space** to activate a focused button. Open **Achievements** from the title screen or pause menu to check eight local achievements and compare your last five shifts. A shift is logged after day five or bankruptcy. Starting over keeps your history and achievements. **Erase all data and achievements** asks for confirmation and keeps only your language and sound preferences. Progress stays on this device. A negative balance after the 20-credit daily expense ends the run.

## Kurulum ve çalıştırma

ZIP paketini bir klasöre çıkar ve `index.html` dosyasını güncel bir masaüstü tarayıcısında aç. HTML, CSS, JavaScript ve gömülü SVG çizimler çevrimdışı çalışır. Harici dosya indirme, npm kurulumu veya derleme gerekmez.

İstersen Python yüklü bir bilgisayarda proje klasöründen `python -m http.server 8080 --bind 127.0.0.1` komutuyla yerel sunucu başlatıp [yerel oyunu açabilirsin](http://127.0.0.1:8080/).

Masa 1280×720 boyutunda tasarlandı. Ekran oranı değiştiğinde arayüz ortalanır ve bütünüyle pencereye sığar. Küçük ekranlarda yazılar da küçülür. Sisteminde hareketi azaltmayı seçersen kâğıt, damga ve sarsıntı animasyonları kapanır. Dördüncü gün 1,3 saniye süren hafif ışık dalgalanması da bu ayarda sabit bir ton değişimine dönüşür.

Açılışta **Başla** ile ilk telsiz bültenini aç. Her vardiyanın başında kısa bir parazit duyarsın. Mesajı okuduktan sonra **Vardiyaya Başla** düğmesine bir kez tıkla veya Enter tuşuna bas. **Devam Et** kayıtlı bültene, sıradaki başvuruya veya rapora döner. **Sıfırla** onay ister. Tab ve Shift+Tab ile düğmeler arasında dolaşabilirsin.

## Masadaki kontroller

| İşlem | Tuş |
| --- | --- |
| Odaktaki düğmeyi etkinleştir | Enter veya Boşluk (Space) |
| Bültenden masaya geç | Enter |
| Radyasyon tara | T |
| Onayla | A veya sol ok |
| Reddet | D, sağ ok veya R |
| Rapordan ilerle veya yeniden başla | Enter |
| Duraklat veya oyuna dön | Esc |
| Sıfırlamaktan vazgeç | Esc |

Tüm işlemleri fareyle de yapabilirsin. **TR / EN** düğmesi başlık ekranında, üst çubukta ve duraklatma menüsünde bulunur. Dil tercihi oyun kaydından ayrı tutulur. Yeni vardiya başlattığında da seçtiğin dil korunur.

**Esc** veya üst çubuktaki duraklatma düğmesi taramayı ve damga sonrası beklemeyi durdurur. Bu menüden **Tam ekran** ile görünümü değiştirebilirsin. Bazı tarayıcılarda Esc önce tam ekrandan çıkar. Bu durumda menü için tekrar Esc kullan.

Başlık ekranında, masada veya Esc menüsünde **Tab** ile ses düğmesine gel. **Enter** veya **Boşluk** ile sesi açınca kısa bir tık duyarsın. Düğmenin etiketi ve ekran okuyucu açık veya kapalı durumunu bildirir. Sesi kapattığında çalmakta olan sesler durur.

Harici kayıt bulunmadığında telsiz, kâğıt, Geiger, damga ve sonuç sesleri Web Audio ile üretilir. Dağıtımına izin verilen MP3 dosyalarını eklemek için [ses kılavuzuna](audio/README.md) bak. Tarayıcı ilk kullanıcı etkileşimine kadar ses çalmayabilir.

## Başarımlar ve vardiya geçmişi

Başlık ekranından veya oyun sırasında **Esc** menüsünden **Başarımlar (X/8)** panelini aç. Sayaç kazandığın yerel başarımların sayısını gösterir. Yeni bir başarım açıldığında karar düğmelerinin üzerindeki şeritte üç saniye görünür. Birkaçını aynı anda kazanırsan bildirimler sırayla gelir. **Geiger Gözcüsü** için yüksek bir dozu ölçüp başvuruyu reddetmen gerekir.

Beşinci günü bitirdiğinde veya iflas ettiğinde vardiyanın özeti **Son 5 Vardiya** sekmesine eklenir. Burada tarih, ulaştığın gün, kasa, doğru ve yanlış karar sayıları, rüşvet durumu ve rütbeyi karşılaştırabilirsin. Başarımlar ve geçmiş bu cihazdaki profile kaydedilir. Steam hesabına aktarılmaz.

- **Sıfırla** mevcut oyunu başa alır. Başarımların ve vardiya geçmişin korunur.
- Paneldeki **Tüm Verileri ve Başarımları Sil** seçeneği ayrıca onay ister. **Tümünü sil** ile onaylarsan oyun kaydı, geçmiş ve başarımlar silinir. Yalnızca dil ve ses tercihlerin kalır.

## Beş günlük vardiya

| Gün | Yürürlükteki talimat |
| --- | --- |
| 17 Aralık 2048 | Belgenin süresi dolmamış olmalı. Yalnızca A-01, B-02 ve C-03 bölgelerini ve GEÇERLİ mührünü kabul et. |
| 18 Aralık 2048 | Önceki kurallar sürer. 3.0 mSv ve üzerini reddet. C-03 için ayrıca tıbbi onay iste. |
| 19 Aralık 2048 | Önceki kurallara ek olarak kişinin beyan ettiği çıkış noktasını belgedeki bölge koduyla karşılaştır. Uyuşmazlık, ŞÜPHELİ veya SİLİNMİŞ mühür ret nedenidir. |
| 20 Aralık 2048 | Erzak azalıyor. Tarihi ve mührü tekrar kontrol et. Para teklifi giriş kurallarını değiştirmez. |
| 21 Aralık 2048 | Son altı başvuruda tüm kurallar geçerli. Çıkış beyanını ve 3.0 mSv sınırını unutma. |

Geçerlilik sınırı her sabah günün tarihine ilerler. O gün sona eren belge kabul edilir. Kitapçık yeni kuralları **YENİ** etiketiyle gösterir. Masanın altındaki satırda önce günlük ipucunu veya başvuruya özel uyarıyı, damgadan sonra kararının gerekçesini görürsün.

Her başvuruda ölçüm gizlidir. **Radyasyon Tara** ile yaklaşık 0,68 saniyede sonucu alırsın. Yüksek dozda gösterge kırmızıya döner ve tıkırtı sıklaşır. Tarama yapmadan karar verebilirsin. İkinci günden itibaren dozu görmesen bile sınır uygulanır.

## Kasa, rapor ve kayıt

- İlk gün kasa 0 krediyle açılır. Doğru kararda 10 kredi kazanır, yanlış kararda 15 kredi kaybedersin. Damga verdiğin kararı gösterir. Sonraki başvuru 1,6 saniye sonra gelir.
- İnsani gerekçeyle kural dışı bir geçişe izin verirsen 15 kredi ceza alırsın. Ertesi gün telsizden bu kararın sonucunu duyabilirsin.
- Rüşveti kabul edersen 25 kredi alır, geçersiz belgeyi onayladığın için 15 kredi kaybedersin. Kasa net 10 kredi artar ama kararın yanlış sayılır ve disiplin notun düşer.
- Altıncı kararın ardından elektrik ve su için 20 kredi kesilir. Gün sonu raporu devri, kazancı, kaybı, gideri, günlük değişimi ve kalan bakiyeyi ayrı gösterir.
- Gider sonrası kasa 0 veya üstündeyse bakiye ertesi güne devreder. Negatifse vardiya iflasla biter. İflas veya beşinci günün ardından **Yeni Vardiya Başlat** ilk güne döndürür.
- Gün, başvuru sırası, karar sayıları, kasa, tamamlanmış tarama, bülten durumu, özel seçimler ve ses tercihi tarayıcının `localStorage` alanına yazılır. Yenileme sırasında son kararı tekrar veremezsin. Rapora dönersen gider ikinci kez kesilmez.
- Duraklatma menüsünde **Yeni vardiya** seçeneğiyle ilerlemeyi sıfırlayabilirsin. Onay penceresinde **Sıfırla** ilk güne döner ve ses tercihini korur. **Vazgeç** önceki menüye döner.
- Kayıt, kullanılan tarayıcı profiline ve adrese bağlıdır. Yerel dosya ve GitHub Pages kayıtları birbirinden ayrıdır. Depolama engellendiğinde oyun uyarı gösterir ve o oturumda çalışmaya devam eder. Sekmeyi yenilersen kayıt kaybolabilir.

## Sığınak değerlendirmesi

Beşinci günü borçsuz bitirirsen 30 dosyadaki doğru ve yanlış sayılarını, en uzun kesintisiz doğru serini, cezanı ve kalan kredini görürsün. Gece değişimi seriyi bozmaz. İnsani istisna yaptıysan veya rüşvet aldıysan finalde bir **Vardiya notu** da görünür.

| Değerlendirme | Koşul |
| --- | --- |
| Örnek Memur | Rüşvet almadan en az %90 isabet, yani 30 kararda en fazla 3 yanlış |
| Şüpheli Nöbetçi | Ceza 60 kredinin altındayken rüşvet kaydı veya %65 ile %90 arası isabet (%90 hariç) |
| Sınır İhlali | %65 altı isabet veya 60 kredi ve üzeri toplam ceza |

Önce iflas, ardından ceza eşiği kontrol edilir. Dördüncü yanlışta ceza 60 krediye ulaşır ve sonuç **Sınır İhlali** olur. Rüşvet alındığında en iyi sonuç **Şüpheli Nöbetçi** olur.

Aynı profilde ve adreste v0.2–v0.8 kayıtları `sinir-kontrolu-2048:shift-v5` biçimine aktarılır. v0.9 ve v1.0 bu biçimi zaten kullanır. Yalnızca eski kayıttan doğrulanabilen başarımlar açılır. Tarama yapıldığına dair kayıt yoksa **Geiger Gözcüsü** verilmez. Üçüncü günü borçsuz tamamlayan eski bir kayıttan dördüncü güne geçebilirsin. Önceki kayıtta bulunmayan seçimler boş bırakılır. Eski sürümün karar sırası bilinmediğinde yıldızlı seri değeri yalnızca kesin olarak belirlenebilen kısmı gösterir. Yeni vardiyalarda tüm seri bilgisi korunur.

## Windows x64 sürümünü indirme

1. [v1.0.2 sürümünden](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/tag/v1.0.2) **Border-Control-2048-1.0.2-Windows-x64.zip** ve **SHA256SUMS.txt** dosyalarını indir.
2. [Dosya doğrulama ve SmartScreen adımlarını](steam_store/PUBLISH_STEPS.md) izle. Arşivde imzasız `Border Control 2048.exe` ve sürümün Git kimliğini taşıyan `RELEASE_MANIFEST.json` yer alır. Kurulum gerekmez.

[Publish verified game](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/publish-release.yml) iş akışı sürüm etiketinde Windows ve fragman işlerini birlikte başlatır. İki iş de geçerse v1.0.2 için kalıcı indirmeleri yayımlar. [Build Windows portable](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/build-windows.yml) ayrı çalıştırılırsa yalnızca test amaçlı geçici bir EXE arşivi üretir.

Electron paketi GitHub'ın Windows makinesinde oluşturulur. İş akışı önce EXE adını, sürümü ve gömülü simgeyi, ardından uygulamanın açılışını ve kayıt erişimini denetler. Oyuncunun bilgisayarında derleme araçlarına ihtiyaç yoktur. Taşınabilir uygulama açılırken geçici dizin kullanır. Windows kayıtları, önceki sürümle aynı `%APPDATA%\Sinir-Kontrolu-2048` profilinde tutulur. Tarayıcı kayıtları ayrıdır.

## Steam mağaza görselleri

![Border Control 2048 mağaza başlığı](steam_store/capsules/header_capsule_920x430.png)

[Ana kapsül](steam_store/capsules/main_capsule_1232x706.png) · [Başlık](steam_store/capsules/header_capsule_920x430.png) · [Küçük kapsül](steam_store/capsules/small_capsule_462x174.png) · [Kütüphane](steam_store/capsules/library_capsule_600x900.png) · [Yayın kontrol listesi](steam_store/LAUNCH_CHECKLIST.md)

[Dikey kapsül](steam_store/capsules/vertical_capsule_748x896.png) · [Kütüphane panoraması](steam_store/capsules/library_hero_3840x1240.png) · [Şeffaf logo](steam_store/capsules/library_logo_1280x720.png) · [Mağaza arka planı](steam_store/capsules/page_background_1438x810.png)

Görseller hazır olarak gelir. Yeniden üretmek için proje kökünde Node.js ve Chrome veya Edge kullan. Tarayıcı farklı bir konumdaysa `CHROME_PATH` ortam değişkeniyle yolunu belirt.

- `node steam_store/render.cjs` tüm mağaza görsellerini ve Windows simgelerini yeniler.
- `node steam_store/render.cjs --extra` dikey kapsülü, panoramayı, şeffaf logoyu ve mağaza arka planını yeniler.
- `node steam_store/render.cjs --icons` yalnızca [184 × 184 uygulama simgesini](steam_store/capsules/client_icon_184x184.jpg) ve [128 × 128 ek kısayol simgesini](steam_store/capsules/shortcut_icon_128x128.png) üretir. Steam kısayolu için [256 × 256 PNG](desktop/icon.png) hazır.

Araç, `index.html` içindeki sığınak sahnesini, amblemi ve İngilizce harfleri `steam_store/desk.svg` ile birleştirir. Oyun çalışırken mağaza görselleri yüklenmez.

## Fragman ve SteamPipe

[İngilizce oynanış fragmanını indir](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/download/v1.0.2/Border-Control-2048-1.0.2-1080p.mp4). Bu 54 saniyelik sesli kayıt oyun içinden alınmıştır. [Kayıt rehberi](steam_store/trailer/README.md) yerelde veya GitHub'da yeni çekimin nasıl alınacağını açıklar.

[SteamPipe kılavuzunda](steam_store/steampipe/README.md) Windows paketini hazırlama, dosya listesini önizleme ve SteamCMD ile yükleme adımları yer alır. VDF dosyalarında uygulama ve depo kimlikleri yer tutucudur. GitHub Actions, Steam'e yükleme veya dal değişikliği yapmaz.

## Dosyalar ve GitHub Pages

| Dosya | İşlev |
| --- | --- |
| `index.html` | Başlık çizimi, telsiz bülteni, kontrol masası, belge, kitapçık, rapor ve final |
| `style.css` | Metal ve kâğıt yüzeyler, ekran ölçeği, tarama ve damga animasyonları |
| `game.js` | 30 başvuru ve portre, kurallar, seçimler, puanlama, ses, kayıt, yerel başarımlar, vardiya geçmişi ve kontroller |
| `README.md` | Kullanım ve yayın rehberi |
| [Destek](steam_store/SUPPORT_FAQ.md) | Kayıtlar, Windows uyarıları, erişilebilirlik ve hata bildirimleri için TR/EN yanıtlar |
| `scripts/distribution-check.cjs` · `scripts/distribution-check.test.cjs` | Yerel bağlantı ve SteamPipe kontrolleri ile bozuk örnekler |
| [Basın kiti](steam_store/PRESS_KIT.md) | İki dilde tanıtım metinleri, fragman, kapsüller ve on Full HD oyun görüntüsü |
| `.nojekyll` | GitHub Pages için doğrudan statik yayın |
| `.github/workflows/build-windows.yml` | Windows için taşınabilir uygulama derlemesi ve açılış testi |
| `audio/manifest.js` | Harici ses listesi. Kayıt yoksa boş listeyle gelir. |
| `audio/prepare.cjs` ve `audio/README.md` | İsteğe bağlı sesleri hazırlama aracı ve rehberi |
| [steam_store/STEAM_LISTING.md](steam_store/STEAM_LISTING.md) | Türkçe ve İngilizce mağaza taslağı, etiket, sistem ve görsel planı |
| [steam_store/ACHIEVEMENTS.json](steam_store/ACHIEVEMENTS.json) | Sekiz yerel başarımın Türkçe ve İngilizce tanımları |
| [steam_store/LAUNCH_CHECKLIST.md](steam_store/LAUNCH_CHECKLIST.md) | Donanım ve ses testleri, Steamworks başvurusu, mağaza ve SteamPipe adımları |
| `steam_store/capsules/` · `steam_store/render.cjs` · `steam_store/desk.svg` | Sekiz mağaza ve kütüphane görseli, iki simge, üretim aracı ve masa çizimi |
| [steam_store/COMPLIANCE_NOTES.md](steam_store/COMPLIANCE_NOTES.md) | İçerik anketi için üretim yöntemleri, yapay zekâ desteği ve ses lisansı kayıtları |
| `scripts/release-check.cjs` · `scripts/check-image.cjs` | Sürüm, dosya, ses ve görsel denetimi |
| `steam_store/record_trailer.cjs` · `.github/workflows/record-trailer.yml` | Oyun içi seslerle çevrimdışı kayıt, kodlama ve bulut çıktısı |
| `steam_store/steampipe/` | Uygulama ve Windows deposu için VDF şablonları, SteamCMD kılavuzu |
| `desktop/icon.svg` · `desktop/icon.png` · `desktop/icon.ico` | Sığınak amblemi, 256 piksel önizleme ve yedi boyutlu Windows simgesi |

İlk beş dosyayı deponun kökünde tut. Alt klasörleri koru. Tarayıcıda oyunu açarken `audio/manifest.js` dosyası da bulunmalı. GitHub'da **Settings → Pages → Build and deployment** bölümünden **Deploy from a branch**, **main** ve **/(root)** seçimlerini kaydet. Mevcut depoda yayın bu konumdan yapılır. Değişiklikler `main` dalına gönderildiğinde Pages dağıtımı otomatik çalışır.

## Sürüm paketi

[Sürüm geçmişi](CHANGELOG.md) · [Yayın adımları](steam_store/PUBLISH_STEPS.md) · [Dosya listesi](steam_store/RELEASE_MANIFEST.json)

Proje kökünde `node scripts/build-release-bundle.cjs` komutuyla görselleri, başarım kimliklerini, sesleri ve Windows sürümünü içeren JSON dosyasını yeniden üret. Depodaki kopya Git etiketini gösterir. İndirilen kopya ayrıca bu etiketin işaret ettiği commit kimliğini içerir. Aynı dosyayı etiketlenmiş, temiz bir Git kopyasında PowerShell ile üretmek için aşağıdaki komutu kullan.

```powershell
node scripts/build-release-bundle.cjs --commit (git rev-parse HEAD) --out dist/RELEASE_MANIFEST.json
```

## Hızlı doğrulama

Dağıtım kontrolleri dört belgenin yerel bağlantılarını ve iki SteamPipe şablonunu çevrimdışı doğrular. Bu kontrolleri bozuk örneklerle sınamak için `node scripts/distribution-check.test.cjs` çalıştır. Test yalnız geçici klasördeki kopyaları değiştirir. GitHub Actions her iki komutu da paketlemeden önce çalıştırır.

Yayın öncesinde proje kökünde Node.js 24 ile `node scripts/release-check.cjs` çalıştır. Ek paket gerekmez. Araç dosyalara yazmadan zorunlu kaynakları, sürüm numaralarını, beş günlük akışın ekran öğelerini, oyundaki sekiz başarımın Türkçe ve İngilizce tanımlarla eşleşmesini, Steam görsellerinin ölçülerini, saydamlığı ve ses listesini denetler. GitHub Actions, etiketin de eşleşmesini bekler. Hata varsa komut 1 döndürür ve Windows paketlemesi başlamaz.

Ses dosyaları değiştiyse `node audio/prepare.cjs` ile listeyi, ardından `node scripts/build-release-bundle.cjs` ile paket bilgilerini güncelle. Görsel hatasında ilgili üretim komutunu çalıştır. Ardından yayın denetimini tekrarla.

<details>
<summary>Test için doğru karar dizileri ve beklenen sonuçlar</summary>

Her sabah bültende Enter’a bas. A onay, D ret anlamına gelir. İlk dört günde rapor, beşinci günün sonunda değerlendirme açılır.

| Gün | Karar sırası | Gider sonrası bakiye |
| --- | --- | --- |
| 1 | `adadda` | 40 |
| 2 | `dadaad` | 80 |
| 3 | `ddadda` | 120 |
| 4 | `addada` | 160 |
| 5 | `addada` | 200 |

İkinci gün üçüncü sıradaki Sema’yı ve üçüncü gün ikinci sıradaki İnci’yi onaylarsan her bir karar 15 kredi cezaya yol açar. Ertesi sabah olumlu haber alırsın. Dördüncü gün ikinci başvuruda rüşveti kabul edersen net 10 kredi kazanırsın. Finalde yanlış karar, disiplin kaydı ve vardiya notu görünür.

</details>

Hatasız oyunda 30 doğru ve 200 krediyle **Örnek Memur** olur, **Kusursuz Vardiya** başarımını açarsın. İlk gün dört doğru ve iki yanlışla gider sonrası −10 kredi kalır ve iflas ekranı açılır. Node.js varsa `node --check game.js` ile sözdizimini denetleyebilirsin.

v1.0.2, ilk kararlı sürümün kayıtlarıyla uyumludur. Steam mağazası yayını, Steamworks entegrasyonu ve cihazlar arasında kayıt eşitleme içermez.
