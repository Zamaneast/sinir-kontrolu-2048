# Sınır Kontrolü: 2048

[Oyunu tarayıcıda aç](https://zamaneast.github.io/sinir-kontrolu-2048/) · [GitHub deposu](https://github.com/Zamaneast/sinir-kontrolu-2048)

**Sürüm 0.2.0** · Kuzey Sığınağı, Kapı 07. Dışarıda hava her gün biraz daha soğuyor. Üç nöbet boyunca 18 kişinin belgesini denetle. Kural kitapçığını her sabah yeniden oku. Tek ihlal, başvuruyu reddetmek için yeterli.

## Kurulum ve çalıştırma

ZIP paketini bir klasöre çıkar ve `index.html` dosyasını güncel bir masaüstü tarayıcısında aç. HTML, CSS, JavaScript ve gömülü SVG çizimler çevrimdışı çalışır. Harici dosya indirme, npm kurulumu veya derleme gerekmez.

İstersen Python yüklü bir bilgisayarda proje klasöründen `python -m http.server 8080 --bind 127.0.0.1` komutuyla yerel sunucu başlatıp [yerel oyunu açabilirsin](http://127.0.0.1:8080/).

Masa 1280×720 boyutunda tasarlandı. Ekran oranı değiştiğinde arayüz ortalanır ve bütünüyle pencereye sığar. Küçük ekranlarda yazılar da küçülür. Hareketi azaltma tercihi desteklenir.

## Masadaki kontroller

| İşlem | Tuş |
| --- | --- |
| Radyasyon tara | T |
| Onayla | A veya sol ok |
| Reddet | D, sağ ok veya R |
| Rapordan ilerle veya yeniden başla | Enter |
| Sıfırlamaktan vazgeç | Esc |

Tüm işlemleri fareyle de yapabilirsin. Üst bardaki ses düğmesi kâğıt hışırtısını, Geiger tıkırtısını, damgayı ve sonuç tonunu açar veya kapatır. Sesler Web Audio API ile üretilir. Tarayıcı ilk kullanıcı etkileşimine kadar ses çalmayabilir.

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
- Gider sonrası kasa 0 veya üstündeyse bakiye ertesi güne devreder. Negatifse vardiya iflasla biter. İflas veya üçüncü günün ardından **Yeniden Başla** ilk güne döndürür.
- Gün, başvuru sırası, karar sayıları, kasa, tamamlanmış tarama ve ses tercihi tarayıcının `localStorage` alanına yazılır. Yenileme sırasında son kararı tekrar veremezsin. Rapora dönersen gider ikinci kez kesilmez.
- Üst sağdaki dairesel ok ile ilerlemeyi sıfırlayabilirsin. Onay penceresinde **Sıfırla** ilk güne döner ve ses tercihini korur. **Vazgeç** oyuna geri döner.
- Kayıt, kullanılan tarayıcı profiline ve adrese bağlıdır. Yerel dosya ve GitHub Pages kayıtları birbirinden ayrıdır. Depolama engellendiğinde oyun uyarı gösterir ve o oturumda çalışmaya devam eder. Sekmeyi yenilersen kayıt kaybolabilir.

## Dosyalar ve GitHub Pages

| Dosya | İşlev |
| --- | --- |
| `index.html` | Kontrol masası, gözetleme penceresi, belge, kitapçık ve rapor |
| `style.css` | Metal ve kâğıt yüzeyler, ekran ölçeği, tarama ve damga animasyonları |
| `game.js` | 18 başvuru ve portre, kurallar, puanlama, ses, kayıt ve kontroller |
| `README.md` | Kullanım ve yayın rehberi |
| `.nojekyll` | GitHub Pages için doğrudan statik yayın |

Bu beş dosyayı deponun kökünde tut. GitHub'da **Settings → Pages → Build and deployment** bölümünden **Deploy from a branch**, **main** ve **/(root)** seçimlerini kaydet. Mevcut depoda yayın bu konumdan yapılır. Değişiklikler `main` dalına gönderildiğinde Pages dağıtımı otomatik çalışır.

## Hızlı doğrulama

İlk günün doğru karar sırası onay, ret, onay, ret, ret, onay şeklindedir. Kusursuz oyunda raporlar sırasıyla 40, 80 ve 120 kredi gösterir. İlk gün dört doğru ve iki yanlışla gider sonrası −10 kredi kalır ve iflas ekranı açılır. Node.js varsa `node --check game.js` ile sözdizimini denetleyebilirsin.

Bu sürüm üç günlük tarayıcı prototipidir. Steam paketi ve cihazlar arasında kayıt eşitleme içermez.
