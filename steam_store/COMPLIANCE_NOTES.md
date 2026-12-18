# Border Control: 2048 · Steamworks inceleme notları

**v1.2.2 · Gönderim öncesi taslak.** [Steamworks içerik anketini](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) doldururken yanıtları gönderilecek Windows paketi, mağaza sayfası ve fragmanla karşılaştır. Genel içerik ve yetişkin içeriği bölümlerinde tüm dosyaları değerlendir. Oyunda kıyamet sonrası bir sığınak, radyasyon riski, sığınak havasının kirlenmesi, geçiş reddi, kıtlık, rüşvet, insani istisnalar ve iflas temaları var. Dördüncü gün kontrol masasındaki ışık 1,3 saniye hafifçe dalgalanır. Hareketi azaltma tercihinde yalnızca sabit bir ton değişimi görülür.

## Kayıt ve başarım kapsamı

Beş günlük hikâyede 30 başvuru ve [sekiz yerel başarım](ACHIEVEMENTS.json) var. Sonsuz Nöbet aynı 30 kişiden günde altısını sıraya alır. İki modun kayıtları, son beş vardiyanın özeti ve Sonsuz Nöbet rekorları yerel profilde tutulur. Bu sürümde Steam Başarımları veya Steam Cloud bağlantısı yoktur. Normal sıfırlama yalnız seçili modu başa alır. Sicildeki ayrı silme işlemi onaylandığında yalnız dil ve ses tercihleri kalır. Oyuncu sürümlü bir JSON yedeğini kendi cihazına kaydedebilir ve seçtiği dosyayı onaylayarak geri yükleyebilir. Yedekte iki modun kayıtları, rekorlar, başarımlar, son beş vardiya ve ses tercihi bulunur. Kaydın dışa aktarılması dosyayı bir sunucuya göndermez.

Oyun klavye ve fare girdilerini kullanır. Oyun Gamepad API kullanmaz. Steam Input örneği klavye komutlarını eşler. Mağazada yalnız bu örneğe dayanarak kontrolcü desteği beyan etme. Mağaza özelliklerini gönderim öncesinde gerçek paketle karşılaştır.

## Görseller ve geliştirme yöntemi

Arayüz, 30 karakter portresi, sığınak, amblem ve harfler projeye özgü SVG, CSS ve JavaScript çizimleridir. Dışarıdan hazır yapay zekâ görseli veya portre dosyası alınmadı. [Görsel üretim aracı](render.cjs) oyundaki sahneyi, [masa çizimini](desk.svg) ve [simgeyi](../desktop/icon.svg) farklı boyutlarda işler. Fragman ve ekran görüntüleri çalışan oyundan alınır.

## Üretken yapay zekâ beyanı

- **Pre-Generated.** Geliştirmede yapay zekâ desteği kullanıldı. Kodlama desteğinin yanında oyuncuya ulaşan Türkçe diyaloglar, telsiz bültenleri, başarım metinleri ve kurallar, İngilizce çeviriler, portreler ve diğer vektör çizimlerinin kodu, arayüz ile ses sentezi bu çalışmaya dahildir. Beyanda bu içerikleri ve mağazada kullanılan türevlerini belirt.
- **Live-Generated.** Oyun sırasında bir üretken yapay zekâ modeli veya hizmeti çalışmaz. Hikâyenin replikleri, başvuruları ve sonuçları önceden tanımlıdır. Telsiz bültenleri ile finaldeki vardiya notu kayıtlı seçimlere göre belirlenir. Yerel oyun kodu Sonsuz Nöbet sırasını karıştırır, kâğıdın açısını belirler ve Web Audio efektlerini üretir.

İngilizce açıklama taslağı

> We used AI-assisted development tools to write game code, Turkish dialogue, radio bulletins, achievement descriptions and rules, English localization, vector drawing code for the characters and environments, and sound synthesis routines. The game uses six original audio files and processes them locally with Web Audio. The store graphics use the same artwork. All scenarios and dialogue are included in the game. No generative AI runs during play.

## Ses ve lisans kayıtları

1.1.0 sürümünde eklenen altı MP3, Teknik Yönetmen (Grok Bot) tarafından proje için oluşturuldu. Özgün dosyalar korundu. Oyun Web Audio ile kısa efektlerin hızını, tonunu ve seviyesini değiştirir, ek sesler ve erken yansımalar üretir. HAVA düştükçe ortam sesini filtreler ve müzikle dengesini değiştirir. Bu işlemler cihazda gerçekleşir. Üretim beyanı, kullanılan yazılımlar, dosya özetleri ve ölçümler [ses kaynakları kaydında](../audio/LICENSES.md) bulunur. Önceden üretilmiş içerik beyanına bu efektleri, ortam sesini ve müziği dahil et.

Oyun ve 54 saniyelik fragman kısa efektler için Web Audio veya ses listesindeki MP3 kayıtlarını kullanır. Masada etkinse ortam sesi ve müzik döngüleri de fragmana girer. Dört kısa efekt ile iki döngünün kaynağını ve dağıtım izinlerini son sürümdeki `audio/manifest.js` ve [sürüm listesi](RELEASE_MANIFEST.json) ile karşılaştır. Eksik kısa efektleri Web Audio üretir.

Her yeni ses için [ses kılavuzunu](../audio/README.md) izle. `audio/LICENSES.md` içinde dosya adını, eser sahibini, kaynak adresini, lisans adını ve sürümünü, edinme tarihini, değişiklikleri SHA-256 değerini ve gerekli atıfları kaydet. Özel belgeleri açık depoya koyma. Oyunda, fragmanda ve herkese açık depoda dağıtım izinlerini ayrı ayrı doğrula. `audio/manifest.js` dosyası ses verisini de içerir. Yayın öncesinde ses listesini ve bu beyanı son paketle karşılaştır.
