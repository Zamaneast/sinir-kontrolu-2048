# Border Control: 2048 · Steamworks inceleme notları

**v1.0.0 Gold Master · Gönderim öncesi taslak.** [Steamworks içerik anketini](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) doldururken yanıtları gönderilecek Windows paketi, mağaza sayfası ve fragmanla karşılaştır. Genel içerik ve yetişkin içeriği bölümlerinde tüm dosyaları değerlendir. Oyunda kıyamet sonrası bir sığınak, radyasyon riski, geçiş reddi, kıtlık, rüşvet, insani istisnalar ve iflas temaları var. Dördüncü gün kontrol masasındaki ışık 1,3 saniye hafifçe dalgalanır. Hareketi azaltma tercihinde yalnızca sabit bir ton değişimi görülür.

## Kayıt ve başarım kapsamı

Beş günlük oyunda 30 başvuru, [sekiz yerel başarım](ACHIEVEMENTS.json) ve son beş vardiyanın özeti bulunur. İlerleme ve geçmiş yerel profilde tutulur. Bu sürümde Steam Başarımları veya Steam Cloud bağlantısı yoktur. Normal sıfırlama geçmişi ve başarımları korur. Paneldeki ayrı silme işlemi onaylandığında yalnız dil ve ses tercihleri kalır.

## Görseller ve geliştirme yöntemi

Arayüz, 30 karakter portresi, sığınak, amblem ve harfler projeye özgü SVG, CSS ve JavaScript çizimleridir. Dışarıdan hazır yapay zekâ görseli veya portre dosyası alınmadı. [Görsel üretim aracı](render.cjs) oyundaki sahneyi, [masa çizimini](desk.svg) ve [simgeyi](../desktop/icon.svg) farklı boyutlarda işler. Fragman ve ekran görüntüleri çalışan oyundan alınır.

## Üretken yapay zekâ beyanı

- **Pre-Generated.** Geliştirmede yapay zekâ desteği kullanıldı. Kodlama desteğinin yanında oyuncuya ulaşan Türkçe diyaloglar, telsiz bültenleri, başarım metinleri ve kurallar, İngilizce çeviriler, portreler ve diğer vektör çizimlerinin kodu, arayüz ile ses sentezi bu çalışmaya dahildir. Beyanda bu içerikleri ve mağazada kullanılan türevlerini belirt.
- **Live-Generated.** Oyun sırasında bir üretken yapay zekâ modeli veya hizmeti çalışmaz. Beş günün replikleri, başvuruları ve sonuçları önceden tanımlıdır. Telsiz bültenleri ile finaldeki vardiya notu kayıtlı seçimlere göre belirlenir. Rastgele kâğıt açısı ile Web Audio efektlerini yerel oyun kodu hesaplar.

İngilizce açıklama taslağı

> We used AI-assisted development tools to write game code, Turkish dialogue, radio bulletins, achievement descriptions and rules, English localization, vector drawing code for the characters and environments, and sound synthesis routines. The store graphics use the same artwork. All scenarios and dialogue are included in the game. No generative AI runs during play.

## Ses ve lisans kayıtları

Bu sürümde oyun ve 54 saniyelik fragman, kısa telsiz paraziti dahil dahili Web Audio efektlerini kullanır. Harici MP3 veya müzik bulunmaz. Kayıt eklenirse ilgili efekt öncelikle MP3’ü kullanır. Çözülemeyen kayıtlarda Web Audio devreye girer.

Her yeni ses için [ses kılavuzunu](../audio/README.md) izle. `audio/LICENSES.md` içinde dosya adını, eser sahibini, kaynak adresini, lisans adını ve sürümünü, edinme tarihini, değişiklikleri ve gerekli atıfları kaydet. Özel belgeleri açık depoya koyma. Oyunda, fragmanda ve herkese açık depoda dağıtım izinlerini ayrı ayrı doğrula. `audio/manifest.js` dosyası ses verisini de içerir. Yayın öncesinde ses listesini ve bu beyanı son paketle karşılaştır.
