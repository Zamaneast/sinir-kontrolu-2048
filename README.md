# Sınır Kontrolü: 2048

Papers, Please tarzında, kıyamet sonrası bir sığınakta geçen tek ekranlı belge kontrol oyununun ilk oynanabilir prototipi. HTML, CSS ve düz JavaScript kullanır; harici kütüphane, npm paketi, build aracı, uzaktan font, görsel veya ağ bağlantısı gerektirmez. Portreler özgün, kod içinde üretilen SVG çizimleridir.

Canlı oyun: [GitHub Pages](https://zamaneast.github.io/sinir-kontrolu-2048/) · Kaynak kod: [Zamaneast/sinir-kontrolu-2048](https://github.com/Zamaneast/sinir-kontrolu-2048).

## Yerel çalıştırma

`index.html` dosyasını güncel bir masaüstü tarayıcısında açın. Kurulum gerekmiyor; `file://` üzerinden çalışır. Alternatif olarak Python yüklüyse bu klasörde `python -m http.server 8080 --bind 127.0.0.1` çalıştırıp `http://127.0.0.1:8080` adresini açın.

Masa 1280×720 olarak tasarlanmıştır ve pencereye bütünüyle sığacak şekilde ölçeklenir. Küçük telefon ekranlarında metinler küçülür; prototip masaüstü kullanımı hedefler. Animasyonlar, sistemin azaltılmış hareket tercihine uyar.

## Oynanış

- Altı başvurunun belgesini sağdaki kurallarla karşılaştırın.
- Tarih **2048-12-17 veya sonrası**, bölge **A-01 / B-02 / C-03**, mühür **GEÇERLİ** olmalıdır. Tek ihlal ret nedenidir.
- **ONAYLA** / **A** ve **REDDET** / **R** ile karar verin. Düğmeler Tab ve Enter/Boşluk ile de kullanılabilir.
- Doğru karar +10 kredi, hatalı karar −15 kredi. Kasa sıfırın altına inebilir.
- Damga oyuncunun verdiği kararı, alt açıklama kararın doğruluğunu gösterir. Sonraki kişi 1,6 saniyede otomatik gelir; bu sırada yeni karar kilitlidir.
- Altıncı karardan sonra rapor açılır. **Yeni Güne Başla** gün sayısını artırır; kasa, doğru/yanlış ve başvuru sayacı sıfırlanır. Aynı başvurular ve sabit 1. gün kuralları tekrar oynanır. Takvim tarihi bu MVP'de değişmez.
- Yenileme oyunu ilk güne döndürür. Kayıt sistemi, su ekonomisi ve sonraki günlere özgü kurallar bu kapsamda bulunmaz.

## Dosyalar

| Dosya | İşlev |
| --- | --- |
| `index.html` | Beş ana bölge, belge ve gün sonu raporu |
| `style.css` | Beton/pas/kâğıt teması, ekran ölçeklemesi, damga animasyonu |
| `game.js` | Altı senaryo, doğrulama, puanlama ve gün döngüsü |
| `.nojekyll` | GitHub Pages için Jekyll işlemesini devre dışı bırakır |
| `README.md` | Yerel kullanım ve yayın talimatları |

## GitHub Pages yayını

1. Hedef GitHub deposunun köküne bu beş dosyayı yükleyin. ZIP paketini kullanıyorsanız önce çıkarın; `index.html` doğrudan yayın kökünde olmalıdır.
2. Depoda **Settings → Pages → Build and deployment** bölümünü açın.
3. **Deploy from a branch** seçin; dosyaların bulunduğu dalı (genellikle `main`) ve **/(root)** klasörünü seçip kaydedin.
4. Pages dağıtımı tamamlandığında aynı sayfada verilen canlı adresi açın. Dosya yolları göreli olduğu için proje alt dizininde de çalışır.

Bu proje `Zamaneast/sinir-kontrolu-2048` deposunda `main` dalının kökünden yayınlanır. Sonraki güncellemelerde beş dosyayı aynı konumda güncellemek yeterlidir; Pages dağıtımı otomatik tetiklenir. Oyun herhangi bir sunucu koduna ihtiyaç duymaz.

## Doğrulama ve kapsam

Senaryolar: geçerli belge; bir gün geçmiş belge; son geçerlilik tarihi tam sınırda olan geçerli belge; yetkisiz bölge; geçersiz mühür; ileri tarihli geçerli belge. İlk gün için beklenen doğru kararlar: **onay, ret, onay, ret, ret, onay**. Kusursuz vardiya: 6 doğru / 0 yanlış / +60 kredi.

Temel sözdizimi kontrolü için Node.js varsa `node --check game.js` kullanılabilir. Node.js oyunu çalıştırmak için gerekli değildir.

Bu bir MVP'dir; Steam paketi, ticari sistem gereksinimi ölçümü, kalıcı kayıt, ses, çok günlük içerik ve kapsamlı platform testleri sonraki aşamalardır. Teknik/tasarımsal kapsam değişikliklerini proje yöneticisi Gemini belirler.
