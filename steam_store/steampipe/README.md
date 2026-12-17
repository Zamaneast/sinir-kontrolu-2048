# Border Control 2048 · Windows x64 SteamPipe kılavuzu

**v0.9.0 RC1** için bu şablon yalnızca `Border Control 2048.exe` dosyasını kurulum köküne eşler. Alt klasörleri taramaz. Varsayılan `"Preview" "1"` ayarı içerik yüklemeden yerel günlük ve dosya listesi oluşturur. SteamCMD oturumu için internet bağlantısı gerekir.

## 1. Steamworks ve SDK hazırlığı

1. Steamworks’te oyunun **AppID** değerini ve **Depots** ekranından Windows içeriğine ait **DepotID** değerini al. Deponun ilgili pakete dahil olduğunu doğrula. **General Installation Settings** altında Windows başlatma dosyasını `Border Control 2048.exe` olarak ayarla.
2. Yükleme hesabının bu oyun için **Edit App Metadata** ve **Publish App Changes To Steam** izinlerini kontrol et. Valve bu iş için ayrı bir hesap öneriyor.
3. [Steamworks SDK](https://partner.steamgames.com/doc/sdk) arşivini proje klasörünün dışında aç. İki VDF dosyasını SDK içindeki `tools\ContentBuilder\scripts` klasörüne kopyala. Aşağıdaki değişiklikleri yalnızca SDK’daki kopyalarda yap.
4. [Windows derleme çıktılarından](https://github.com/Zamaneast/sinir-kontrolu-2048/actions/workflows/build-windows.yml) `Border-Control-2048-0.9.0-Windows-x64.zip` arşivini aç. Test ettiğin taşınabilir EXE’yi `content\win64` klasörüne koy. Eksik klasörleri oluştur.

```text
tools\ContentBuilder\
  builder\steamcmd.exe
  scripts\app_build.vdf
  scripts\depot_build_win64.vdf
  content\win64\Border Control 2048.exe
  output\win64\
```

| Yer tutucu | Kullanılacak değer |
| --- | --- |
| `APP_ID` | `app_build.vdf` içindeki sayısal oyun kimliği |
| `DEPOT_ID` | Her iki VDF dosyasında aynı sayısal Windows depo kimliği |
| `STEAM_USER` | Aşağıdaki komutlarda yükleme hesabının kullanıcı adı |

VDF’deki tırnakları koru. Başka bir sürüm yüklüyorsan `Desc` alanındaki sürümü de güncelle.

## 2. SteamCMD oturumu

PowerShell’i SDK içindeki `tools\ContentBuilder\builder` klasöründe aç. Aşağıdaki tüm PowerShell komutlarını aynı klasörde çalıştır.

```powershell
.\steamcmd.exe +login STEAM_USER
```

İstendiğinde parolanı yalnızca SteamCMD’nin parola istemine gir ve Steam Guard doğrulamasını tamamla. SteamCMD’de `info` ile bağlı hesabı kontrol et, ardından `quit` yaz. Parolayı veya doğrulama kodunu komut satırına, VDF’ye ya da Git’e yazma. Oturum belirteci içeren `config.vdf` dosyasını paylaşma.

## 3. Önizleme

`app_build.vdf` içindeki `"Preview" "1"` satırını koru. İlk komutun sonucunu Windows derlemesinin SHA-256 değeriyle karşılaştır. Eşleşiyorsa ikinci komutla önizlemeyi çalıştır.

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '..\content\win64\Border Control 2048.exe'
.\steamcmd.exe +login STEAM_USER +run_app_build "..\scripts\app_build.vdf" +quit
```

`..\output\win64` içindeki son günlükleri ve dosya listesini incele. Doğru depoda **yalnızca bir dosya** görmelisin. Adı `Border Control 2048.exe` olmalı ve kurulum kökünde yer almalı. Hata, eksik dosya veya fazladan içerik varsa dur. Kimlikleri, klasörleri ve dosya adını düzeltip önizlemeyi tekrarla.

## 4. Tek komutla yükleme

Yalnızca önizleme başarılı olduğunda ve yüklemeye hazır olduğunda, SDK içindeki `scripts\app_build.vdf` dosyasını aynı klasöre `app_upload.vdf` adıyla kopyala. **Sadece bu yeni kopyada** `"Preview" "1"` değerini `"Preview" "0"` yap. İçerik veya kimlikler değiştiyse önce yeni bir önizleme al.

```powershell
.\steamcmd.exe +login STEAM_USER +run_app_build "..\scripts\app_upload.vdf" +quit
```

Bu komut içeriği Steam’e gönderir. Şablonda `SetLive` bulunmadığı için **default ve beta dalları değişmez**. Steamworks’te **Your Builds** ekranında yeni **BuildID** değerini, açıklamayı ve depoyu kontrol et. Bir dal seçmeden işlemi bitir.

Ayarların ve komutların dayanağı Valve’ın [Uploading to Steam](https://partner.steamgames.com/doc/sdk/uploading) kılavuzundaki **Advanced Build Scripts** ve **Using SteamPipe In A CI/CD Environment** bölümleridir.
