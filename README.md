# Sınır Kontrolü: 2048 / Border Control: 2048

[Oyunu tarayıcıda aç](https://zamaneast.github.io/sinir-kontrolu-2048/) · [GitHub deposu](https://github.com/Zamaneast/sinir-kontrolu-2048)

**v0.7.0** · Kuzey Sığınağı, Kapı 07. Dışarıda hava her gün biraz daha soğuyor. Üç nöbet boyunca 18 kişinin belgesini denetle. Kural kitapçığını her sabah yeniden oku. Tek ihlal, başvuruyu reddetmek için yeterli.

## English quick start

[Play in your browser](https://zamaneast.github.io/sinir-kontrolu-2048/) or extract the source ZIP and open `index.html`. Press **TR / EN** on the title screen to switch to English. Select **Start** to begin a three-day shift. Check every permit against the day's rules. Press **T** to scan, **A** or **←** to approve, **D** or **→** to reject. Press **Esc** to pause, change language or sound, toggle full screen or start over. Your language and progress are stored locally. A negative balance after the 20-credit daily expense ends the run.

## Kurulum ve çalıştırma

ZIP paketini bir klasöre çıkar ve `index.html` dosyasını güncel bir masaüstü tarayıcısında aç. HTML, CSS, JavaScript ve gömülü SVG çizimler çevrimdışı çalışır. Harici dosya indirme, npm kurulumu veya derleme gerekmez.

İstersen Python yüklü bir bilgisayarda proje klasöründen `python -m http.server 8080 --bind 127.0.0.1` komutuyla yerel sunucu başlatıp [yerel oyunu açabilirsin](http://127.0.0.1:8080/).

Masa 1280×720 boyutunda tasarlandı. Ekran oranı değiştiğinde arayüz ortalanır ve bütünüyle pencereye sığar. Küçük ekranlarda yazılar da küçülür. Sisteminde hareketi azaltmayı seçersen kâğıt, damga ve sarsıntı animasyonları kapanır.

Açılışta **Başla** ile nöbete gir. Kayıt varsa **Devam Et** seni sıradaki başvuruya veya rapora götürür. **Sıfırla** onay ister ve ses tercihini korur. Tab ve Shift+Tab ile düğmeler arasında dolaşabilirsin.

## Masadaki kontroller

| İşlem | Tuş |
| --- | --- |
| Radyasyon tara | T |
| Onayla | A veya sol ok |
| Reddet | D, sağ ok veya R |
| Rapordan ilerle veya yeniden başla | Enter |
| Duraklat veya oyuna dön | Esc |
| Sıfırlamaktan vazgeç | Esc |

Tüm işlemleri fareyle de yapabilirsin. **TR / EN** düğmesi başlık ekranında, üst çubukta ve duraklatma menüsünde bulunur. Dil tercihi oyun kaydından ayrı tutulur. Yeni vardiya başlattığında da seçtiğin dil korunur.

**Esc** veya üst çubuktaki duraklatma düğmesi taramayı ve damga sonrası beklemeyi durdurur. Bu menüden **Tam ekran** ile görünümü değiştirebilirsin. Bazı tarayıcılarda Esc önce tam ekrandan çıkar. Bu durumda menü için tekrar Esc kullan.

Ses düğmesi kâğıt hışırtısını, Geiger tıkırtısını, damgayı ve sonuç tonunu açar veya kapatır. Harici kayıt bulunmadığında sesler Web Audio ile üretilir. Dağıtımına izin verilen MP3 dosyalarını eklemek için [ses kılavuzuna](audio/README.md) bak. Tarayıcı ilk kullanıcı etkileşimine kadar ses çalmayabilir.

## Üç nöbet

| Gün | Yürürlükteki talimat |
| --- | --- |
| 17 Aralık 2048 | Belgenin süresi dolmamış olmalı. Yalnızca A-01, B-02 ve C-03 bölgelerini ve GEÇERLİ mührünü kabul et. |
| 18 Aralık 2048 | Önceki kurallar sürer. 3.0 mSv ve üzerini reddet. C-03 için ayrıca tıbbi onay iste. |
| 19 Aralık 2048 | Önceki kurallara ek olarak kişinin beyan ettiği çıkış noktasını belgedeki bölge koduyla karşılaştır. Uyuşmazlık, ŞÜPHELİ veya SİLİNMİŞ mühür ret nedenidir. |

Geçerlilik sınırı her sabah günün tarihine ilerler. O gün sona eren belge kabul edilir. Kitapçık yeni kuralları **YENİ** etiketiyle gösterir.

Her başvuruda ölçüm gizlidir. **Radyasyon Tara** ile yaklaşık 0,68 saniyede sonucu alırsın. Yüksek dozda gösterge kırmızıya döner ve tıkırtı sıklaşır. Tarama yapmadan karar verebilirsin. İkinci günden itibaren dozu görmesen bile sınır uygulanır.

## Kasa, rapor ve kayıt

- İlk gün kasa 0 krediyle açılır. Doğru kararda 10 kredi kazanır, yanlış kararda 15 kredi kaybedersin. Damga kararını, alt satır kararın gerekçesini gösterir. Sonraki başvuru 1,6 saniye sonra gelir.
- Altıncı kararın ardından elektrik ve su için 20 kredi kesilir. Gün sonu raporu devri, kazancı, kaybı, gideri, günlük değişimi ve kalan bakiyeyi ayrı gösterir.
- Gider sonrası kasa 0 veya üstündeyse bakiye ertesi güne devreder. Negatifse vardiya iflasla biter. İflas veya üçüncü günün ardından **Yeni Vardiya Başlat** ilk güne döndürür.
- Gün, başvuru sırası, karar sayıları, kasa, tamamlanmış tarama ve ses tercihi tarayıcının `localStorage` alanına yazılır. Yenileme sırasında son kararı tekrar veremezsin. Rapora dönersen gider ikinci kez kesilmez.
- Duraklatma menüsünde **Yeni vardiya** seçeneğiyle ilerlemeyi sıfırlayabilirsin. Onay penceresinde **Sıfırla** ilk güne döner ve ses tercihini korur. **Vazgeç** önceki menüye döner.
- Kayıt, kullanılan tarayıcı profiline ve adrese bağlıdır. Yerel dosya ve GitHub Pages kayıtları birbirinden ayrıdır. Depolama engellendiğinde oyun uyarı gösterir ve o oturumda çalışmaya devam eder. Sekmeyi yenilersen kayıt kaybolabilir.

## Sığınak değerlendirmesi

Üçüncü gün borçsuz biterse toplam doğru ve yanlış sayılarını, en uzun kesintisiz doğru serini, cezanı ve kalan kredini görürsün. Gece değişimi seriyi bozmaz.

| Değerlendirme | Koşul |
| --- | --- |
| Örnek Memur | En az %90 isabet |
| Şüpheli Nöbetçi | %65 ile %90 arası isabet, %90 hariç |
| Sınır İhlali | %65 altı isabet veya 60 kredi ve üzeri toplam ceza |

Ceza eşiği yüzdeye göre önceliklidir. Dört yanlış 60 kredi cezaya denk gelir. Beş yanlışta üç günlük net bakiye zaten negatif olur. İflas, rütbe değerlendirmesinden önce gelir.

v0.3 kaydı aynı adreste doğrudan okunur. Bu kayıt yoksa v0.2 kaydı ilk açılışta aktarılır. Eski sürümün karar sırası bilinmediğinde yıldızlı seri değeri yalnızca kesin olarak belirlenebilen kısmı gösterir. Yeni vardiyalarda tüm seri bilgisi korunur.

## Windows x64 sürümünü indirme

1. [Build Windows portable](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/build-windows.yml) sayfasını GitHub oturumun açıkken ziyaret et.
2. Yeşil işaretli v0.7.0 çalışmasını aç. **Artifacts** altında **Border-Control-2048-0.7.0-Windows-x64** bağlantısına tıkla.
3. ZIP'i çıkar. Uygulama imzasızdır. [Dosya doğrulama ve SmartScreen adımlarını](steam_store/LAUNCH_CHECKLIST.md) izle. `Border Control 2048.exe` kurulum gerektirmez.

Yeni derleme başlatmak için depoya yazma yetkisiyle aynı iş akışında **Run workflow → main → Run workflow** seç. `v` ile başlayan bir Git etiketi gönderildiğinde de derleme otomatik başlar. Süresi dolmuş bir indirme için yeni bir çalışma gerekir.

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

[Record gameplay trailer](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/record-trailer.yml) bölümünde v0.7.0 kaydını aç. **Artifacts** altındaki **Border-Control-2048-Trailer-1080p** arşivinde İngilizce oynanışın 39 saniyelik, sesli MP4 kaydı bulunur. [Kayıt rehberi](steam_store/trailer/README.md) yerelde veya GitHub'da yeni çekimin nasıl alınacağını açıklar.

[SteamPipe kılavuzunda](steam_store/steampipe/README.md) Windows paketini hazırlama, dosya listesini önizleme ve SteamCMD ile yükleme adımları yer alır. VDF dosyalarında uygulama ve depo kimlikleri yer tutucudur. GitHub Actions, Steam'e yükleme veya dal değişikliği yapmaz.

## Dosyalar ve GitHub Pages

| Dosya | İşlev |
| --- | --- |
| `index.html` | Başlık çizimi, kontrol masası, belge, kitapçık, rapor ve final |
| `style.css` | Metal ve kâğıt yüzeyler, ekran ölçeği, tarama ve damga animasyonları |
| `game.js` | 18 başvuru ve portre, kurallar, puanlama, ses, kayıt ve kontroller |
| `README.md` | Kullanım ve yayın rehberi |
| `.nojekyll` | GitHub Pages için doğrudan statik yayın |
| `.github/workflows/build-windows.yml` | Windows için taşınabilir uygulama derlemesi ve açılış testi |
| `audio/manifest.js` | Harici ses listesi. Kayıt yoksa boş listeyle gelir. |
| `audio/prepare.cjs` ve `audio/README.md` | İsteğe bağlı sesleri hazırlama aracı ve rehberi |
| [steam_store/STEAM_LISTING.md](steam_store/STEAM_LISTING.md) | Türkçe ve İngilizce mağaza taslağı, etiket, sistem ve görsel planı |
| [steam_store/LAUNCH_CHECKLIST.md](steam_store/LAUNCH_CHECKLIST.md) | Donanım ve ses testleri, Steamworks başvurusu, mağaza ve SteamPipe adımları |
| `steam_store/capsules/` · `steam_store/render.cjs` · `steam_store/desk.svg` | Sekiz mağaza ve kütüphane görseli, iki simge, üretim aracı ve masa çizimi |
| [steam_store/COMPLIANCE_NOTES.md](steam_store/COMPLIANCE_NOTES.md) | İçerik anketi için üretim yöntemleri, yapay zekâ desteği ve ses lisansı kayıtları |
| `scripts/release-check.cjs` · `scripts/check-image.cjs` | Sürüm, dosya, ses ve görsel denetimi |
| `steam_store/record_trailer.cjs` · `.github/workflows/record-trailer.yml` | Oyun içi seslerle çevrimdışı kayıt, kodlama ve bulut çıktısı |
| `steam_store/steampipe/` | Uygulama ve Windows deposu için VDF şablonları, SteamCMD kılavuzu |
| `desktop/icon.svg` · `desktop/icon.png` · `desktop/icon.ico` | Sığınak amblemi, 256 piksel önizleme ve yedi boyutlu Windows simgesi |

İlk beş dosyayı deponun kökünde tut. Alt klasörleri koru. Tarayıcıda oyunu açarken `audio/manifest.js` dosyası da bulunmalı. GitHub'da **Settings → Pages → Build and deployment** bölümünden **Deploy from a branch**, **main** ve **/(root)** seçimlerini kaydet. Mevcut depoda yayın bu konumdan yapılır. Değişiklikler `main` dalına gönderildiğinde Pages dağıtımı otomatik çalışır.

## Hızlı doğrulama

Yayın öncesinde proje kökünde Node.js 24 ile `node scripts/release-check.cjs` çalıştır. Ek paket gerekmez. Araç dosyalara yazmadan zorunlu kaynakları, sürüm numaralarını, Steam görsellerinin ölçülerini, saydamlığı ve ses listesini denetler. GitHub Actions, etiketin de eşleşmesini bekler. Hata varsa komut 1 döndürür ve Windows paketlemesi başlamaz.

Ses dosyaları değiştiyse `node audio/prepare.cjs` ile listeyi güncelle. Görsel hatasında ilgili üretim komutunu çalıştır. Ardından yayın denetimini tekrarla.

İlk günün doğru karar sırası onay, ret, onay, ret, ret, onay şeklindedir. Kusursuz oyunda raporlar sırasıyla 40, 80 ve 120 kredi gösterir. İlk gün dört doğru ve iki yanlışla gider sonrası −10 kredi kalır ve iflas ekranı açılır. Node.js varsa `node --check game.js` ile sözdizimini denetleyebilirsin.

Bu sürüm üç günlük tarayıcı ve Windows prototipidir. Steam mağazası yayını, Steamworks entegrasyonu ve cihazlar arasında kayıt eşitleme içermez.
