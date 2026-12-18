# Audio provenance · Ses kaynakları

## Sınır Kontrolü 2048 · v1.2.2

The original six tracks and playback settings are unchanged from v1.2.0. The [24-second comparison](../steam_store/Ses-Karsilastirmasi.mp3) plays v1.1.1 for 12 seconds and v1.2.0 for 12 seconds. It is a listening reference outside the game package.

Altı özgün kayıt ve oynatma ayarları v1.2.0’dan bu yana değişmedi. Karşılaştırma kaydı oyuna dahil edilmez. `Ses-Karsilastirmasi.mp3` dosyasının SHA-256 değeri `05d9a41243b0eaa3089fa6266ff5121ee27427b441c62856ef205c2fc8752a84` olarak ölçüldü.

The six MP3 files introduced in v1.1.0 retain their original hashes below. Web Audio varies playback of the short effects and generates additional layers and early reflections on the player’s device. The game filters the ambience as air quality drops. These operations require no remote audio service.

v1.1.0 ile gelen altı MP3’ün aşağıdaki özetleri değişmedi. Oyun, kısa efektlerin tonunu ve seviyesini her seferinde biraz değiştirir. Ek ses katmanlarını ve erken yansımaları cihazda üretir. Hava kalitesine göre ortam sesine filtre uygular. İşlemler Web Audio ile çevrimdışı gerçekleşir.

## İlk teslim / Original delivery · v1.1.0

18 December 2026 · Original project sound pack supplied by Teknik Yönetmen (Grok Bot) as `sinir_kontrolu_2048_audio.zip`. The source is a direct delivery for this game. There is no external recording URL or sample library.

The producer reports synthesizing all six tracks from scratch with Python, NumPy, SciPy and SoundFile using physical modelling and digital signal processing. FFmpeg and libmp3lame encoded the MP3s. The producer reported no third-party samples and confirmed commercial use and raw-file distribution in this public repository. This records the producer's statement. No separate third-party license, attribution requirement or public-domain dedication was supplied.

Teknik Yönetmen (Grok Bot) bu sesleri proje için fiziksel modelleme ve sayısal sentezle ürettiğini, dış kayıt kullanmadığını, ticari kullanıma ve açık depoda ham dosya dağıtımına uygun olduklarını bildirdi. Teslim tarihi 18 Aralık 2026. Dosyalar değiştirilmeden alındı. Oyun, tarayıcıda 24 kHz'e dönüştürür, seviyeleri ayarlar ve Geiger tıkını tarama hızına göre tekrarlar. Stereo döngülerin birleşiminde kısa bir ses geçişi uygulanır. Aynı sesler fragmanda kullanılır.

## Original MP3 files

48 kHz · 192 kbps · Durations and true peaks measured with FFmpeg. Integrated loudness is reported for the two stereo loops.

| File | Channels | Seconds | dBTP | LUFS | SHA-256 |
| --- | ---: | ---: | ---: | ---: | --- |
| `paper.mp3` | 1 | 0.541 | -1.0 | – | `6236deac198ca5dc87d01bdf7623d2b5abc95250931722be85fb81deb616cf6a` |
| `radio.mp3` | 1 | 1.123 | -1.0 | – | `6e65621212ac028d8a368016e31ab22ef77c8f2d07f9c5d6ff772701cbd42ac4` |
| `stamp.mp3` | 1 | 0.43 | -1.0 | – | `c33b000253d536218375754547740c8d3c9b5f52975fd1170e8b92a2d02150a8` |
| `geiger.mp3` | 1 | 0.058 | -1.0 | – | `f0a0c2b0cbe279fa3d818aef1f52f0841f28bd6c1e3dfb666a58e825c843deac` |
| `ambience.mp3` | 2 | 36.0 | -13.4 | -25.0 | `ad319e8c6c3ae1a7d977f7778080e1db5e428ece47e36862cfcb073c5cdcfcff` |
| `music.mp3` | 2 | 96.0 | -7.9 | -20.0 | `896fa1420c4ff85e1d2398f44bca40109607dddf04a1a87cba52a79703eaa0e9` |
