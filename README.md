# Sınır Kontrolü: 2048 / Border Control: 2048

[Oyunu tarayıcıda aç](https://zamaneast.github.io/sinir-kontrolu-2048/) · [Destek / Support](steam_store/SUPPORT_FAQ.md) · [Basın kiti / Press kit](steam_store/PRESS_KIT.md) · [GitHub deposu](https://github.com/Zamaneast/sinir-kontrolu-2048)

**v1.2.2** · Kuzey Sığınağı, Kapı 07. Dışarıda hava her gün biraz daha soğuyor. Hikâyede 17–21 Aralık 2048 boyunca 30 kişinin belgesini denetle. Bazı kararlarının sonucunu ertesi sabah telsizden öğreneceksin. Kural kitapçığını her sabah yeniden oku. Tek ihlal, başvuruyu reddetmek için yeterli. **Sonsuz Nöbet**’te ise sıra her seferinde değişir. İki modda da hatalı onaylar içerideki havayı kirletir.

## English quick start

[Play in your browser](https://zamaneast.github.io/sinir-kontrolu-2048/) or extract the source ZIP and open `index.html`. Select **TR / EN** to switch to English. **Start** opens the five-day story. **Endless Shift** is available from the main menu and the story ending. Each mode saves separately on this device.

- Read the radio bulletin and press **Enter** or click **Begin Shift**. Check six permits a day against the rulebook. At the desk, press **T** to scan, **Enter**, **A** or **←** to approve, and **R**, **Backspace**, **D** or **→** to reject.
- Use **Tab** or **Shift+Tab** to select a button. **Enter** or **Space** then activates that button. **Esc** pauses the game and focuses **Resume**. Returning restores focus. You can change language, sound and full screen in the pause menu.
- With Steam Input, you can map A to Enter, B to Backspace, X to T, Menu to Esc, RB to Tab and LB to Shift+Tab. The game reads keyboard commands and has no native Gamepad API support.
- **AIR** starts at 100. A wrong approval costs 25 points. Recover 10 each morning, up to 100. At 50 or less the meter turns amber. At 25 or less it turns red with higher contrast. The bunker hum darkens and the music recedes at each threshold. At zero, **Bunker Contaminated** ends your run immediately and goes on your record. The report shows your closing credits, air, correct calls and mistakes. At 95% air the next morning adds just 5 percentage points.
- Both modes charge 20 credits per day. In the story, a negative closing balance ends the run. Your calls can change the next bulletin, and a bribe can cost you the top rank.
- In **Endless Shift**, the 30 applicants arrive in random order. From day four the radiation limit drops by 0.1 mSv a day to a minimum of 2.0 mSv. A negative balance ends the run immediately. Check today’s limit in the bulletin and tomorrow’s in the report. Both show your best day and your record for correct decisions. The final report shows the limit in effect when your run ended.
- Open **Achievements** from the title screen or pause menu to check eight local story achievements and your last five runs. Resetting a mode keeps the other save, your history, achievements and personal bests. **Erase all data and achievements** asks for confirmation and keeps only your language and sound preferences.
- In the **Officer File**, select **Export Save** to download a JSON backup of both modes, records, achievements, the last five shifts and sound settings. Select **Import Save** to choose a backup up to 64 KiB. Confirmation replaces your local progress and returns you to the main menu. Cancelling or selecting an invalid file leaves the current save intact.
- Backups are local. If storage is blocked, full or corrupt, the game displays a message and continues in memory. Export before closing a private window or reloading the page. Steam Cloud sync is unavailable.

## Kurulum ve çalıştırma

ZIP paketini bir klasöre çıkar ve `index.html` dosyasını güncel bir masaüstü tarayıcısında aç. HTML, CSS, JavaScript ve gömülü SVG çizimler çevrimdışı çalışır. Harici dosya indirme, npm kurulumu veya derleme gerekmez.

İstersen Python yüklü bir bilgisayarda proje klasöründen `python -m http.server 8080 --bind 127.0.0.1` komutuyla yerel sunucu başlatıp [yerel oyunu açabilirsin](http://127.0.0.1:8080/).

Masa 1280×720 boyutunda tasarlandı. Ekran oranı değiştiğinde arayüz ortalanır ve bütünüyle pencereye sığar. Küçük ekranlarda yazılar da küçülür. Sisteminde hareketi azaltmayı seçersen kâğıt, damga ve sarsıntı animasyonları kapanır. Dördüncü gün 1,3 saniye süren hafif ışık dalgalanması da bu ayarda sabit bir ton değişimine dönüşür.

Açılışta **Başla** ile hikâyedeki ilk telsiz bültenini aç. Her vardiyanın başında kısa bir parazit duyarsın. Mesajı okuduktan sonra **Vardiyaya Başla** düğmesine bir kez tıkla veya Enter tuşuna bas. **Devam Et** kayıtlı bültene, sıradaki başvuruya veya rapora döner. **Sonsuz Nöbet** kendi kaydından devam eder. Duraklatma menüsünden **Ana Menü** ile mod değiştirebilirsin. **Sıfırla** onay ister. Tab ve Shift+Tab ile düğmeler arasında dolaşabilirsin.

## Masadaki kontroller

| İşlem | Tuş |
| --- | --- |
| Sonraki veya önceki düğmeyi seç | Tab veya Shift+Tab |
| Odaktaki düğmeyi etkinleştir | Enter veya Boşluk (Space) |
| Bültenden masaya geç | Enter veya Boşluk |
| Radyasyon tara | T |
| Masada onayla | Enter, A veya sol ok |
| Masada reddet | R, Backspace, D veya sağ ok |
| Raporda seçili işlemi uygula | Enter veya Boşluk |
| Duraklat veya oyuna dön | Esc |
| Sıfırlamaktan vazgeç | Esc |

**Tab** veya **Shift+Tab** ile seçtiğin düğme belirgin bir çerçeveyle gösterilir. Bir düğme odaktayken **Enter** ve **Boşluk** o düğmeyi çalıştırır. Masada doğrudan onay vermek için **A** kullanabilirsin. Tuşu basılı tutmak veya damga sırasında tekrar basmak ikinci karar üretmez.

Tüm işlemleri fareyle de yapabilirsin. **TR / EN** düğmesi başlık ekranında, üst çubukta ve duraklatma menüsünde bulunur. Dil tercihi oyun kaydından ayrı tutulur. Yeni vardiya başlattığında da seçtiğin dil korunur.

**Esc** veya üst çubuktaki duraklatma düğmesi taramayı ve damga sonrası beklemeyi durdurur. Odak **Devam Et** düğmesine geçer. Oyuna dönünce önceki seçimine geri gelir. Bu menüden **Tam ekran** ile görünümü değiştirebilirsin. Bazı tarayıcılarda Esc önce tam ekrandan çıkar. Bu durumda menü için tekrar Esc kullan.

Başlık ekranında, masada veya Esc menüsünde **Tab** ile ses düğmesine gel. **Enter** veya **Boşluk** ile sesi açınca kısa bir tık duyarsın. Düğmenin etiketi ve ekran okuyucu açık veya kapalı durumunu bildirir. Sesi kapattığında çalmakta olan sesler durur.

Oyunda kâğıt, damga, telsiz ve Geiger için dört kısa MP3 ile masada çalan iki stereo döngü var. Kısa efektlerin hızı, tonu ve seviyesi her çalındığında biraz değişir. Web Audio ek sesleri ve kısa yansımaları cihazında üretir. Oyun dışarıdan ses indirmez. Bir efekt eksikse Web Audio yedek sesi üretir. [Ses kılavuzu](audio/README.md) kayıt seçimini, [kaynak beyanı](audio/LICENSES.md) altı dosyanın üretim bilgilerini ve ölçümlerini içerir. Tarayıcı ilk kullanıcı etkileşimine kadar ses çalmayabilir.

### Steam Input ile örnek tuş eşlemesi

Oyun fare ve klavye kullanır. Yerel Gamepad API desteği bulunmaz. Steam Input üzerinden denetleyici düğmelerini aşağıdaki gibi klavye tuşlarına eşleyebilirsin. Bu örnek, mağazada kontrolcü desteği beyanı anlamına gelmez.

| Xbox düzenindeki düğme | Klavye karşılığı | İşlev |
| --- | --- | --- |
| A | Enter | Masada onayla veya seçili düğmeyi etkinleştir |
| B | Backspace | Masada reddet |
| X | T | Tara |
| Menü | Esc | Duraklat veya oyuna dön |
| RB / LB | Tab / Shift+Tab | Sonraki / önceki düğmeye geç |

## Başarımlar ve vardiya geçmişi

Başlık ekranından veya oyun sırasında **Esc** menüsünden **Başarımlar (X/8)** panelini aç. Sayaç hikâyede kazandığın yerel başarımların sayısını gösterir. Yeni bir başarım açıldığında karar düğmelerinin üzerindeki şeritte üç saniye görünür. Birkaçını aynı anda kazanırsan bildirimler sırayla gelir. **Geiger Gözcüsü** için yüksek bir dozu ölçüp başvuruyu reddetmen gerekir.

Hikâyenin beşinci gününü bitirdiğinde, iflas ettiğinde veya sığınak kirlendiğinde vardiyanın özeti **Son 5 Vardiya** sekmesine eklenir. Burada tarih, ulaştığın gün, kasa, doğru ve yanlış karar sayıları, rüşvet durumu ve rütbeyi karşılaştırabilirsin. ∞ işareti Sonsuz Nöbet’i belirtir. Başarımlar ve geçmiş bu cihazdaki profile kaydedilir. Steam hesabına aktarılmaz.

- **Sıfırla** yalnızca seçili modu başa alır. Diğer modun kaydı, başarımların, vardiya geçmişin ve Sonsuz Nöbet rekorların korunur.
- Paneldeki **Tüm Verileri ve Başarımları Sil** seçeneği ayrıca onay ister. **Tümünü sil** ile onaylarsan iki modun kayıtları, geçmiş, başarımlar ve rekorlar silinir. Yalnızca dil ve ses tercihlerin kalır.

## Kayıt yedekleme ve geri yükleme

Ana menüde veya **Esc** menüsünde **Başarımlar** düğmesiyle **Nöbetçi Sicili**’ni aç.

1. **Kaydı Dışa Aktar** ile JSON dosyasını bilgisayarına kaydet. Yedek, iki modun ilerlemesini, kişisel rekorlarını, tüm başarımlarını, son beş vardiyanı ve ses tercihini içerir.
2. Kaydı taşımak istediğin tarayıcı veya Windows uygulamasında aynı paneli aç. **İçe Aktar** ile oyunun ürettiği JSON dosyasını seç. Dosya sınırı 64 KiB.
3. Mevcut ilerlemenin yerine yedeği yüklemek istiyorsan **Geri yükle** ile onayla. Oyun ana menüye döner. İptal edersen veya dosya geçersizse mevcut kayıt korunur.

Sürüm bilgisi taşıyan JSON yedekleri v1.2.2 ile başlar. İlk yedek biçiminin sürüm numarası 1’dir. Eski bir kaydı taşımak için önce aynı profil ve adreste güncel sürümü açıp yedek al. Steam Cloud eşitlemesi yoktur. Tarayıcı ve Windows kayıtları otomatik olarak birbirine aktarılmaz.

**Depolama uyarısı** görürsen oyunu yenilemeden yedeğini dışa aktar. Depolama engellendiğinde, kota dolduğunda veya yerel kayıt bozuksa oyun bellekte sürer. Gizli pencerede oturum bittiğinde kayıt kaybolabilir. Normal bir pencerede yerel depolamaya izin verip yedeği içe aktarabilirsin.

## Hava ve kirlenme

**HAVA** iki modda da 100 puanla başlar. Reddetmen gereken birini onaylarsan 25 puan kaybedersin. Hatalı ret havayı etkilemez. Her yeni günün başında 10 puan geri gelir. Gösterge 100’ü geçmez. 50 ve altında kehribar rengine, 25 ve altında kırmızıya döner. Her iki eşikte de sığınak uğultusunun tonu koyulaşır, müzik hafifçe geri çekilir. Kritik değeri okumayı kolaylaştırmak için kırmızı uyarının kontrastı artırıldı. Puan sıfıra indiği anda **Sığınak Kirlendi** sonucu sicile işlenir ve nöbet biter.

Her iki modun gün sonu ve sonuç ekranlarında kasa (KR), HAVA, doğru ve yanlış karar sayıları birlikte görünür. Ertesi güne geçerken raporda geri kazanacağın hava miktarını görürsün. Örneğin `85% → 95% (+10%)` veya `95% → 100% (+5%)` yazabilir. %100’de artış olmaz.

## Sonsuz Nöbet

Ana menüde veya beş günlük hikâyenin finalinde **Sonsuz Nöbet**’i seç. Her gün rastgele altı kişi gelir. 30 kişi de kontrolden geçene kadar aynı kişiyi ikinci kez görmezsin. Sonra sıra yeniden karışır. Belge ayrıntıları her nöbette değişir. İlk üç gün kitapçıktaki kurallar aşamalı olarak devreye girer. Dördüncü günden itibaren doz sınırı her gün 0,1 mSv azalır. 2,0 mSv’de sabit kalır.

Sabah bülteninde bugünün, gün sonu raporunda yarının doz sınırına bak. İlk gün doz sınırı yoktur. İflas veya kirlenme nedeniyle nöbet biterse rapor son günün sınırını gösterir. İki ekranda da **En İyi Gün** ve **En Çok Doğru** rekorlarını görebilirsin.

Günlük gider 20 kredidir. Bir kararın ya da giderin ardından kasa eksiye düşerse nöbet o anda biter. En ileri günün (`bestEndlessDay`) ve en yüksek doğru karar sayın (`bestEndlessCorrect`) yerel profilinde saklanır. Başarımlar yalnız hikâyede açılır.

## Beş günlük hikâye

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
- Rüşveti kabul edersen 25 kredi alır, geçersiz belgeyi onayladığın için 15 kredi kaybedersin. Kasa net 10 kredi artar ama kararın yanlış sayılır ve disiplin notun düşer. Rüşvet ve insani istisna da hatalı onay sayıldığından her biri 25 hava puanı götürür.
- Altıncı kararın ardından elektrik ve su için 20 kredi kesilir. Gün sonu raporu devri, kazancı, kaybı, gideri, günlük değişimi ve kalan bakiyeyi ayrı gösterir.
- Hikâyede gider sonrası kasa 0 veya üstündeyse bakiye ertesi güne devreder. Negatifse vardiya iflasla biter. İflas veya beşinci günün ardından **Yeni Vardiya Başlat** ilk güne döndürür.
- Gün, başvuru sırası, karar sayıları, kasa, hava, tamamlanmış tarama, bülten durumu, özel seçimler ve ses tercihi tarayıcının `localStorage` alanına yazılır. Yenileme sırasında son kararı tekrar veremezsin. Rapora dönersen gider ikinci kez kesilmez.
- Duraklatma menüsünde **Yeni vardiya** seçeneğiyle yalnızca etkin moddaki ilerlemeyi sıfırlayabilirsin. Onay penceresinde **Sıfırla** ilk güne döner ve ses tercihini korur. **Vazgeç** önceki menüye döner.
- Yerel kayıt tarayıcı profiline ve adrese bağlıdır. GitHub Pages, yerel dosya ve Windows uygulaması arasında geçiş yaparken [JSON yedeği](#kayıt-yedekleme-ve-geri-yükleme) kullanabilirsin.

## Sığınak değerlendirmesi

Hikâyede beşinci günü hava tükenmeden ve borçsuz bitirirsen 30 dosyadaki doğru ve yanlış sayılarını, en uzun kesintisiz doğru serini, cezanı ve kalan kredini görürsün. Gece değişimi seriyi bozmaz. İnsani istisna yaptıysan veya rüşvet aldıysan finalde bir **Vardiya notu** da görünür.

| Değerlendirme | Koşul |
| --- | --- |
| Örnek Memur | Rüşvet almadan en az %90 isabet, yani 30 kararda en fazla 3 yanlış |
| Şüpheli Nöbetçi | Ceza 60 kredinin altındayken rüşvet kaydı veya %65 ile %90 arası isabet (%90 hariç) |
| Sınır İhlali | %65 altı isabet veya 60 kredi ve üzeri toplam ceza |

Hava kaldığı sürece hikâye finalinde önce iflas, ardından ceza eşiği kontrol edilir. Dördüncü yanlışta ceza 60 krediye ulaşır ve sonuç **Sınır İhlali** olur. Rüşvet alındığında en iyi sonuç **Şüpheli Nöbetçi** olur.

v0.2–1.2.1 arasındaki yerel kayıtlar desteklenir. Hava değeri kayıtlıysa korunur, eksikse 100 puanla devam edersin. Aynı profilde ve adreste v0.2–v0.8 kayıtları `sinir-kontrolu-2048:shift-v5` biçimine aktarılır. v0.9, v1.0, v1.1 ve v1.2 bu biçimi zaten kullanır. Yalnızca eski kayıttan doğrulanabilen başarımlar açılır. Tarama yapıldığına dair kayıt yoksa **Geiger Gözcüsü** verilmez. Üçüncü günü borçsuz tamamlayan eski bir kayıttan dördüncü güne geçebilirsin. Önceki kayıtta bulunmayan seçimler boş bırakılır. Eski sürümün karar sırası bilinmediğinde yıldızlı seri değeri yalnızca kesin olarak belirlenebilen kısmı gösterir. Yeni vardiyalarda tüm seri bilgisi korunur.

## Windows x64 sürümünü indirme

1. [v1.2.2 sürümünden](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/tag/v1.2.2) **Border-Control-2048-1.2.2-Windows-x64.zip** ve **SHA256SUMS.txt** dosyalarını indir.
2. [Dosya doğrulama ve SmartScreen adımlarını](steam_store/PUBLISH_STEPS.md) izle. Arşivde imzasız `Border Control 2048.exe` ve sürümün Git kimliğini taşıyan `RELEASE_MANIFEST.json` yer alır. Kurulum gerekmez.

[Publish verified game](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/publish-release.yml) iş akışı sürüm etiketinde Windows ve fragman işlerini birlikte başlatır. İki iş de geçerse v1.2.2 için kalıcı indirmeleri yayımlar. [Build Windows portable](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/build-windows.yml) ayrı çalıştırılırsa yalnızca test amaçlı geçici bir EXE arşivi üretir.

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

[İngilizce oynanış fragmanını indir](https://github.com/Zamaneast/sinir-kontrolu-2048/releases/download/v1.2.2/Border-Control-2048-1.2.2-1080p.mp4). Bu 54 saniyelik sesli kayıt oyun içinden alınmıştır. [Kayıt rehberi](steam_store/trailer/README.md) yerelde veya GitHub'da yeni çekimin nasıl alınacağını açıklar.

[SteamPipe kılavuzunda](steam_store/steampipe/README.md) Windows paketini hazırlama, dosya listesini önizleme ve SteamCMD ile yükleme adımları yer alır. VDF dosyalarında uygulama ve depo kimlikleri yer tutucudur. GitHub Actions, Steam'e yükleme veya dal değişikliği yapmaz.

## Dosyalar ve GitHub Pages

| Dosya | İşlev |
| --- | --- |
| `index.html` | Başlık çizimi, mod seçimi, telsiz bülteni, hava göstergesi, kontrol masası, belge, kitapçık, rapor ve final |
| `style.css` | Metal ve kâğıt yüzeyler, ekran ölçeği, tarama ve damga animasyonları |
| `game.js` | 30 başvuru ve portre, hikâye ve Sonsuz Nöbet, hava, kurallar, seçimler, puanlama, ses, otomatik kayıt, JSON yedekleri, yerel başarımlar, vardiya geçmişi ve kontroller |
| `README.md` | Kullanım ve yayın rehberi |
| [Destek](steam_store/SUPPORT_FAQ.md) | Kayıtlar, Windows uyarıları, erişilebilirlik ve hata bildirimleri için TR/EN yanıtlar |
| `scripts/smoke-test.cjs` | Ek paket gerektirmeyen hızlı oyun testi |
| `scripts/shift.test.cjs` | Hikâye, HAVA ve Sonsuz Nöbet kurallarının otomatik testleri |
| `scripts/distribution-check.cjs` · `scripts/distribution-check.test.cjs` | Yerel bağlantı ve SteamPipe kontrolleri ile bozuk örnekler |
| [Basın kiti](steam_store/PRESS_KIT.md) | İki dilde tanıtım metinleri, fragman, kapsüller ve on Full HD oyun görüntüsü |
| `.nojekyll` | GitHub Pages için doğrudan statik yayın |
| `.github/workflows/build-windows.yml` | Windows için taşınabilir uygulama derlemesi ve açılış testi |
| `audio/manifest.js` | Dört kısa efekt ve iki stereo döngünün gömülü MP3 verileri |
| `audio/prepare.cjs` · `audio/README.md` · `audio/LICENSES.md` | Ses hazırlama aracı, ses kılavuzu ve kaynak beyanı |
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

Proje kökünde Node.js 24 ile tek komut çalıştır. Ek paket veya npm kurulumu gerekmez.

```sh
node scripts/smoke-test.cjs
```

Windows paketi, fragman ve GitHub yayın iş akışları hızlı testi, `node scripts/shift.test.cjs` ile vardiya testlerini, yayın denetimini ve dağıtım testlerini ayrı ayrı çalıştırır.

Dağıtım kontrolleri beş mağaza belgesi ile iki ses belgesinin yerel bağlantılarını, iki rehberdeki son beş kontrolün aynı olduğunu ve iki SteamPipe şablonunu çevrimdışı doğrular. Bu kontrolleri bozuk örneklerle sınamak için `node scripts/distribution-check.test.cjs` çalıştır. Test yalnız geçici klasördeki kopyaları değiştirir. GitHub Actions her iki komutu da paketlemeden önce çalıştırır.

Yayın öncesinde proje kökünde Node.js 24 ile `node scripts/release-check.cjs` çalıştır. Ek paket gerekmez. Araç dosyalara yazmadan zorunlu kaynakları, sürüm numaralarını, iki moda ait ekran öğelerini, HAVA göstergesini, oyundaki sekiz başarımın Türkçe ve İngilizce tanımlarla eşleşmesini, Steam görsellerinin ölçülerini, saydamlığı ve ses listesini denetler. GitHub Actions, etiketin de eşleşmesini bekler. Hata varsa komut 1 döndürür ve Windows paketlemesi başlamaz.

Ses dosyaları değiştiyse [kaynak beyanını](audio/LICENSES.md) ve SHA-256 değerlerini güncelle. `node audio/prepare.cjs` ile listeyi, ardından `node scripts/build-release-bundle.cjs` ile paket bilgilerini yenile. Görsel hatasında ilgili üretim komutunu çalıştır. Ardından yayın denetimini tekrarla. [Fiziksel Windows testi ve son miks dinlemesi](steam_store/LAUNCH_CHECKLIST.md) ayrı yapılır. [24 saniyelik ses karşılaştırması](steam_store/Ses-Karsilastirmasi.mp3) yalnızca dinleme içindir. Oyunun ses listesine eklenmez.

<details>
<summary>Test için doğru karar dizileri ve beklenen sonuçlar</summary>

Hikâyede her sabah bültende Enter’a bas. A onay, D ret anlamına gelir. İlk dört günde rapor, beşinci günün sonunda değerlendirme açılır.

| Gün | Karar sırası | Gider sonrası bakiye |
| --- | --- | --- |
| 1 | `adadda` | 40 |
| 2 | `dadaad` | 80 |
| 3 | `ddadda` | 120 |
| 4 | `addada` | 160 |
| 5 | `addada` | 200 |

İkinci gün üçüncü sıradaki Sema’yı ve üçüncü gün ikinci sıradaki İnci’yi onaylarsan her bir karar 15 kredi cezaya yol açar. Ertesi sabah olumlu haber alırsın. Dördüncü gün ikinci başvuruda rüşveti kabul edersen net 10 kredi kazanırsın. Finalde yanlış karar, disiplin kaydı ve vardiya notu görünür.

Hava ve iflası ayrı denemek için ilk gün `aaaaaa` kararlarını ver. Üçüncü hatalı kabulde gösterge 25’e düşer. Gün sonunda kasa eksiye iner. İkinci bir oyunda ilk günü hatasız geç, ikinci gün tüm başvuruları onayla. Üçüncü günün başında 35 hava puanın kalır. İlk iki kişiyi onaylarsan ikinci onayda hava tükenir ve kirlenme sicile işlenir.

</details>

Hatasız oyunda 30 doğru ve 200 krediyle **Örnek Memur** olur, **Kusursuz Vardiya** başarımını açarsın. İlk gün dört doğru ve iki yanlışla gider sonrası −10 kredi kalır ve iflas ekranı açılır. Node.js varsa `node --check game.js` ile sözdizimini denetleyebilirsin.

v1.2.2, önceki yerel kayıtları destekler. Steam mağazası yayını, Steamworks entegrasyonu ve cihazlar arasında otomatik kayıt eşitleme içermez.
