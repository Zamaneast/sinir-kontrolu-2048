"use strict";

// All displayed copy is keyed independently of the decisions and the saved record.
// In each pair, Turkish comes first. Numbered placeholders have language-specific order.
const COPY = {
  title: ["Sınır Kontrolü: 2048","Border Control: 2048"],
  brand: ["SINIR KONTROLÜ","BORDER CONTROL"],
  station: ["KUZEY SIĞINAĞI","NORTH SHELTER"],
  gate: ["KAPI 07","GATE 07"],
  desk: ["Sınır kontrol masası","Checkpoint desk"],
  titleOptions: ["Vardiya seçenekleri","Shift options"],
  tagline: ["Sığınak Kapısı","Shelter Gate"],
  terminal: ["Vardiya Terminali","Shift Terminal"],
  start: ["BAŞLA","START"],
  resume: ["DEVAM ET","CONTINUE"],
  menu: ["ANA MENÜ","MAIN MENU"],
  air: ["HAVA","AIR"],
  airTomorrow: ["SABAH HAVASI","AIR AT DAWN"],
  airHelp: ["Hatalı onay −25 puan. Yeni günde +10. Sıfırda sığınak kapanır.","Wrong approvals cost 25 points. Recover 10 each morning. Zero ends the shift."],
  endless: ["SONSUZ NÖBET","ENDLESS SHIFT"],
  endlessResume: ["SONSUZ NÖBET · DEVAM","ENDLESS SHIFT · RESUME"],
  endlessBest: ["Rekor · Gün {0} / {1} doğru","Best · Day {0} / {1} correct"],
  limitToday: ["DOZ SINIRI","DOSE LIMIT"],
  limitTomorrow: ["YARINKİ SINIR","NEXT LIMIT"],
  noLimit: ["Yok","None"],
  bestDay: ["EN İYİ GÜN","BEST DAY"],
  bestCorrect: ["EN ÇOK DOĞRU","MOST CORRECT"],
  endlessIntro: ["Altı kişi yolda. Yanlış kabul havadan 25 puan götürür. Kasa eksiye düşerse kapıyı kapat.","Six arrivals. A wrong approval costs 25 air points. Shut the gate if the till goes negative."],
  endlessOrder: ["Filtreler yıpranıyor. Bugün {0} mSv ve üzerini geri çevir. Çıkış kodlarını karşılaştır.","Filters are wearing out. Reject readings of {0} mSv and above. Cross-check departure codes."],
  endlessNext: ["Filtreler gece yenilenecek. Yeni genelgeyi oku.","Filters will be serviced tonight. Read the new order."],
  fullAir: ["Filtre temiz. Yarın altı kişi daha bekleniyor.","Filter clear. Six more arrivals expected tomorrow."],
  endlessRules: ["Filtre denetimi","Filter check"],
  tradeLine: ["Erzak listesi bende.","I have the ration list."],
  endlessHint: ["Sınır {0} mSv. Çıkış kodunu ve tıbbi onayı karşılaştır.","Limit {0} mSv. Check departure codes and medical clearance."],
  endlessResult: ["Kasa eksiye düştü. Nöbeti {0} doğru kararla bitirdin.","The till is short. You finished with {0} correct."],
  contaminated: ["Kirlenme","Pollution"],
  airFail: ["Sığınak Kirlendi","Bunker Contaminated"],
  airLost: ["Filtre tükendi. Zehirli hava koğuşlara ulaştı.","The filter failed. Toxic air reached the dormitories."],
  resetEndless: ["Sonsuz Nöbet kaydın silinecek. Hikâye ve rekorların korunacak.","Your Endless Shift will reset. Story progress and records will be kept."],
  reset: ["SIFIRLA","RESET"],
  resetTitle: ["Oyunu sıfırla?","Reset progress?"],
  resetMessage: ["Vardiya kaydın ve kredilerin silinecek. İlk güne döneceksin.","You'll lose your saved shift and credits and return to day one."],
  confirm: ["Sıfırla","Reset"],
  cancel: ["Vazgeç","Cancel"],
  muted: ["SES: KAPALI","SOUND: OFF"],
  unmuted: ["SES: AÇIK","SOUND: ON"],
  locale: ["Dil","Language"],
  switchLanguage: ["İngilizceye geç","Switch to Turkish"],
  sound: ["Ses","Sound"],
  on: ["Açık","On"],
  off: ["Kapalı","Off"],
  pause: ["Duraklat (Esc)","Pause (Esc)"],
  paused: ["Vardiya Duraklatıldı","Shift Paused"],
  back: ["DEVAM ET","RESUME"],
  fullscreen: ["Tam ekran","Full screen"],
  fsError: ["Tam ekrana geçilemedi.","Full screen is unavailable."],
  unavailable: ["Desteklenmiyor","Unavailable"],
  startOver: ["Yeni vardiya","New shift"],
  archive: ["Nöbetçi sicili","Officer file"],
  story: ["Ana hikâye","Story"],
  awards: ["Başarımlar","Achievements"],
  earnedAward: ["Başarım açıldı","Achievement unlocked"],
  locked: ["Kilitli","Locked"],
  unlocked: ["Açık","Unlocked"],
  records: ["Son 5 vardiya","Last 5 shifts"],
  noHistory: ["Henüz kapanmış vardiya yok.","No completed shifts on file."],
  fileHelp: ["Final, iflas ve kirlenme kaydedilir. ∞ Sonsuz Nöbet’i gösterir.","Finals, bankruptcy and contamination are logged. ∞ marks Endless Shift."],
  filedOn: ["Tarih","Date"],
  conduct: ["Disiplin","Conduct"],
  clearRecord: ["Temiz","Clear"],
  grade: ["Rütbe","Rank"],
  close: ["Kapat","Close"],
  erase: ["Tüm verileri ve başarımları sil","Erase all data and achievements"],
  eraseTitle: ["Sicili tamamen sil?","Erase the entire file?"],
  eraseMessage: ["İki modun kaydı, rekorlar, sicil ve başarımlar silinecek. Dil ve ses ayarların korunacak.","Both saves, records, history and achievements will be erased. Language and sound settings will be kept."],
  eraseYes: ["Tümünü sil","Erase all"],
  storageShort: ["Oturumluk kayıt","Session save"],
  storageLong: ["Oturumluk kayıt. Sicilden yedek alabilirsin.","Session only. Export a backup from your file."],
  repaired: ["Kayıt okunamadı. Yeni bir kayıt açıldı.","Save unreadable. A new save has been opened."],
  repairedPart: ["Kayıttaki eksik alanlar onarıldı.","Missing save data was repaired."],
  exportSave: ["Kaydı Dışa Aktar","Export Save"],
  importSave: ["İçe Aktar","Import Save"],
  exportLabel: ["Kaydı Dışa Aktar · JSON yedeği indir","Export Save · Download a JSON backup"],
  importLabel: ["İçe Aktar · JSON yedeği seç","Import Save · Choose a JSON backup"],
  exportStarted: ["Yedek hazır. İndirmeleri kontrol et.","Backup ready. Check your downloads."],
  exportFailed: ["Yedek oluşturulamadı. Kaydın değişmedi.","Could not create a backup. Your save is unchanged."],
  badBackup: ["Geçersiz veya uyumsuz yedek. Kaydın değişmedi.","Invalid or incompatible backup. Your save is unchanged."],
  readBackup: ["Yedek kontrol ediliyor…","Checking backup…"],
  restoreTitle: ["Yedek geri yüklensin mi?","Restore this backup?"],
  restoreMessage: ["İki modun ilerlemesi, rekorlar, başarımlar, sicil ve ses ayarı bu yedekle değişecek. Ana menüye döneceksin.","This replaces both saves, records, achievements, history and sound preference. You’ll return to the main menu."],
  restoreTemp: ["Kayıt yalnızca bu oturumda kullanılabilir.","This save may only last for this session."],
  restoreYes: ["Geri yükle","Restore"],
  restored: ["Yedek geri yüklendi.","Backup restored."],
  day: ["GÜN","DAY"],
  dayNumber: ["{0}. GÜN","DAY {0}"],
  date: ["{0} ARALIK 2048","{0} DECEMBER 2048"],
  days: ["17 – 21 ARALIK 2048","17 – 21 DECEMBER 2048"],
  balance: ["KASA","BALANCE"],
  unit: ["KR","CR"],
  tally: ["DOĞRU / YANLIŞ","RIGHT / WRONG"],
  remaining: ["KALAN BAŞVURU","CASES LEFT"],
  camera: ["KAM 07","CAM 07"],
  owner: ["Başvuru sahibi","Applicant"],
  origin: ["ÇIKIŞ NOKTASI","DEPARTURE"],
  papers: ["Belge inceleme","Document inspection"],
  authority: ["SIĞINAKLAR BİRLİĞİ","SHELTER UNION"],
  permit: ["GEÇİŞ BELGESİ","ENTRY PERMIT"],
  name: ["AD SOYAD","FULL NAME"],
  region: ["BÖLGE KODU","ZONE CODE"],
  expiry: ["SON GEÇERLİLİK","EXPIRY DATE"],
  seal: ["RESMÎ MÜHÜR","OFFICIAL SEAL"],
  medical: ["TIBBİ ONAY","MEDICAL CLEARANCE"],
  yes: ["VAR","YES"],
  no: ["YOK","NO"],
  GEÇERLİ: ["GEÇERLİ","VALID"],
  GEÇERSİZ: ["GEÇERSİZ","INVALID"],
  ŞÜPHELİ: ["ŞÜPHELİ","SUSPECT"],
  SİLİNMİŞ: ["SİLİNMİŞ","SMUDGED"],
  circular: ["İÇ İŞLERİ / GENELGE","INTERIOR / ORDER"],
  rules: ["KURAL KİTAPÇIĞI","RULEBOOK"],
  footer: ["Tek ihlal bile ret gerekçesidir.","One violation is enough to deny entry."],
  chapter1: ["Temel kontrol","Basic checks"],
  chapter2: ["Bölge ve radyasyon","Zones and radiation"],
  chapter3: ["Sıkıyönetim","Martial law"],
  chapter4: ["Kıtlık ve rüşvet","Rations and bribes"],
  chapter5: ["Son vardiya","The last shift"],
  new: ["YENİ","NEW"],
  dateRule: ["Son geçerlilik","Expiry date"],
  validFrom: ["{0} veya sonrası.","{0} or later."],
  regionsRule: ["Kabul edilen bölgeler","Permitted zones"],
  sealRule: ["Resmî mühür","Official seal"],
  validSeal: ["Mühür GEÇERLİ olmalı.","The seal must read VALID."],
  unclearSeal: ["ŞÜPHELİ veya SİLİNMİŞ ise reddet.","Reject SUSPECT or SMUDGED seals."],
  radiation: ["Radyasyon","Radiation"],
  doseRule: ["{0} mSv ve üzerini reddet.","Reject at {0} mSv or above."],
  medRule: ["Tıbbi onay","Medical clearance"],
  zoneC: ["C-03 için onay zorunlu.","Required for C-03."],
  originRule: ["Çıkış noktası","Departure zone"],
  match: ["Beyan ile bölge kodu eşleşmeli.","Must match the permit’s zone code."],
  expired: ["Belgenin süresi dolmuş.","The permit has expired."],
  banned: ["{0} bölgesinden giriş yasak.","Zone {0} is closed to arrivals."],
  sealFailure: ["Mühür {0}.","The seal is {0}."],
  unsafe: ["Radyasyon {0} mSv. Değer {1} mSv altında olmalı.","Dose of {0} mSv. It must be below {1} mSv."],
  missing: ["C-03 için tıbbi onay eksik.","No medical clearance for C-03."],
  mismatch: ["Çıkış {0}, belgede {1} yazıyor.","They said {0}. The permit says {1}."],
  valid: ["Tüm giriş koşulları sağlanıyor.","All entry requirements are met."],
  hint1: ["Tek ihlalde reddet. Her hatalı onay havayı 25 puan düşürür.","Reject any violation. Each wrong approval costs 25 air points."],
  hint2: ["Dozu kontrol et. C-03 için tıbbi onay ara.","Check the dose. Look for medical clearance on C-03 permits."],
  hint3: ["Beyan edilen çıkış noktasını bölge koduyla karşılaştır.","Compare the stated departure zone with the code on the permit."],
  hint4: ["Dünün belgesi bugün geçmez. Mühre de bak.","Yesterday’s permits have expired. Check the seal, too."],
  hint5: ["Son vardiya. 3.0 mSv sınırını unutma.","Last shift. Remember the 3.0 mSv limit."],
  radio: ["Sığınak telsizi","Shelter radio"],
  channel: ["KANAL 07","CHANNEL 07"],
  begin: ["VARDİYAYA BAŞLA","BEGIN SHIFT"],
  radio1: ["Kuzey Kapısı, duyuyor musun? Son otobüs geldi, camın önündeki çizgiyi boş tut.","North Gate, do you copy? Keep the line clear for the last bus."],
  radio2: ["C-03’te filtre patladı. Sayacı aç, revir onayı olmayanı geri çevir.","A filter blew in C-03. Switch on the counter and check their medical clearance."],
  radio3: ["Sıkıyönetim başladı. Bu sabah her yolcuya nereden geldiğini sor.","Martial law is in force. Check where each passenger came from."],
  radio4: ["Erzak yarıya indi. Dün gece bir nöbetçinin cebinden üç kişilik tayın çıktı.","Rations have been cut in half. Last night they caught a guard with enough for three."],
  radio5: ["Altı kişi daha, sonra kapıya kaynak vuruyoruz. Son damgadan sonra içeri geç.","Six more, then we weld the gate shut. Get inside after the last stamp."],
  antennaYes: ["Sema anteni onardı, tüneldeki çocukların yerini bulduk. Sıkıyönetim başladı, çıkışları denetle.","Sema fixed the antenna and we found the kids in the tunnel. Martial law now requires departure checks."],
  antennaNo: ["Tünel anteni hâlâ sessiz, çocuklardan haber yok. Sıkıyönetim başladı, çıkışları denetle.","The tunnel antenna is down and there’s no word from the kids. Martial law now requires departure checks."],
  insulinYes: ["İnci’nin getirdiği insülin çocuk koğuşuna ulaştı. Erzak yarıya indi, kapıda para döndüğü söyleniyor.","İnci’s insulin reached the children’s ward. Rations are down by half and we hear cash is changing hands at the gate."],
  insulinNo: ["Çocuk koğuşunda son insülin de bitti. Erzak yarıya indi, kapıda para döndüğü söyleniyor.","The children’s ward is out of insulin. Rations are down by half and we hear cash is changing hands at the gate."],
  bribeYes: ["Denetçi masandaki parayı sordu. Altı kişi daha, sonra kapıya kaynak vuruyoruz.","The inspector asked about the money on your desk. Six more, then we weld the gate shut."],
  antennaOffer: ["Sema’nın onayı yok. Tüneldeki çocuklara ancak o ulaşabilir.","Sema has no clearance. Only she can reach the kids in the tunnel."],
  antennaAccepted: ["Tıbbi onay eksik. Sema anten kulesine koştu.","No clearance. Sema ran for the antenna tower."],
  antennaDenied: ["Tıbbi onay eksik. Tünelden ses gelmiyor.","No clearance. The tunnel has gone silent."],
  insulinOffer: ["İnci çocuk koğuşuna insülin götürüyor. Mührüne bak.","İnci has insulin for the children’s ward. Look at her seal."],
  insulinAccepted: ["Mühür şüpheli. İnci soğuk kutuyu revire götürdü.","Suspect seal. İnci took the cooler to the ward."],
  insulinDenied: ["Mühür şüpheli. İlaçlar dışarıda kaldı.","Suspect seal. The medicine stayed outside."],
  bribeOffer: ["Rüşvet · Onaylarsan +25 KR alırsın. Disiplin notun düşer.","Bribe · Approve for +25 CR. It goes on your record."],
  bribeAccepted: ["Süresi dolmuş. Rüşvet +25 KR, ceza −15 KR. Disiplin kaydı açıldı.","Expired. Bribe +25 CR, fine −15 CR. Misconduct logged."],
  bribeDenied: ["Belgenin süresi dolmuş. Parayı geri ittin.","Expired permit. You slid the money back."],
  illicit: ["Rüşvet","Bribe"],
  shiftNote: ["Vardiya notu","Shift note"],
  exceptions: ["İnsani istisna × {0}","Humanitarian exceptions × {0}"],
  discipline: ["Disiplin notu düştü. Rüşvet siciline işlendi.","Discipline downgraded. Bribe on record."],
  file: ["BAŞVURU","CASE"],
  right: ["Doğru","Correct"],
  wrong: ["Yanlış","Wrong"],
  ok: ["DOĞRU","CORRECT"],
  error: ["HATALI","WRONG"],
  geiger: ["Geiger sayacı","Geiger counter"],
  standby: ["BEKLEMEDE","STANDBY"],
  scanning: ["TARANIYOR","SCANNING"],
  hot: ["YÜKSEK DOZ","HIGH DOSE"],
  safe: ["GÜVENLİ","SAFE"],
  scan: ["RADYASYON TARA","SCAN DOSE"],
  approve: ["ONAYLA","APPROVE"],
  reject: ["REDDET","REJECT"],
  approved: ["ONAYLANDI","APPROVED"],
  rejected: ["REDDEDİLDİ","REJECTED"],
  report: ["Gün Sonu Raporu","End of Day Report"],
  reportShort: ["GÜN SONU","DAY END"],
  reportFail: ["Vardiya Sonlandırıldı (İflas)","Shift Ended (Bankrupt)"],
  failed: ["İFLAS","BANKRUPT"],
  carry: ["Devir","Opening balance"],
  earned: ["Kazanılan kredi","Credits earned"],
  lost: ["Kaybedilen kredi","Credits lost"],
  expenses: ["Sığınak gideri · Elektrik ve su","Shelter costs · Power and water"],
  change: ["Günlük değişim","Net change"],
  overdrawn: ["Kasa açık verdi. Nöbeti devret.","The till is short. Hand over your post."],
  tomorrow: ["Sabah radyasyon kontrolü başlıyor. Yeni genelgeyi oku.","Radiation checks start at dawn. Read the new order."],
  curfew: ["Sıkıyönetim ilan edildi. Yarın çıkış beyanlarını da denetle.","Martial law. Check departure zones tomorrow."],
  shortage: ["Depo bu gece kilitlendi. Yarın tayınlar azalacak.","They locked the stores tonight. Smaller rations tomorrow."],
  shutdown: ["Kaynak ekibi kapıda. Yarın son vardiyan.","The welding crew is here. Tomorrow is your last shift."],
  next: ["YENİ GÜNE BAŞLA","START NEXT DAY"],
  restart: ["YENİ VARDİYA BAŞLAT","START NEW SHIFT"],
  final: ["SIĞINAK DEĞERLENDİRMESİ","SHELTER ASSESSMENT"],
  finalShort: ["DEĞERLENDİRME","ASSESSMENT"],
  accuracy: ["İSABET","ACCURACY"],
  percent: ["%{0}","{0}%"],
  best: ["En uzun doğru serisi","Best streak"],
  penalties: ["Toplam ceza","Total penalties"],
  threshold: ["İhlal eşiği","Breach threshold"],
  ledger: ["5. gün / Devir {0} / Kararlar {1} / Gider {2}","Day 5 / Opening {0} / Decisions {1} / Costs {2}"],
  partial: ["* Eski kayıtta karar sırası yok. Yalnızca bilinen seri gösterilir.","* Older save. Only the confirmed streak is shown."],
  exemplary: ["Örnek Memur","Model Officer"],
  exemplaryNote: ["Kaynak ışığı camı doldurdu. Amir elini omzuna koydu. “Tamamdır. Geç içeri.”","Welding sparks lit up the glass. The chief put a hand on your shoulder. “That’s it. Come inside.”"],
  watch: ["Şüpheli Nöbetçi","Under Watch"],
  watchNote: ["Sabah sayımında iki dosya daha istediler. Artık her damganı bir nöbetçi izleyecek.","They asked for two more files at roll call. A guard will watch every stamp from now on."],
  breach: ["Sınır İhlali","Border Breach"],
  breachNote: ["Kapı mühürlendi. Damganı masada bırak. İç denetim seni alt katta bekliyor.","The gate is sealed. Leave your stamp on the desk. Internal Affairs is waiting downstairs."],
  job0: ["Arıtma teknisyeni", "Water technician"],
  line0: ["Sabah altıdan beri sıradayım.", "Been in line since six."],
  job1: ["Hurdacı", "Scrap dealer"],
  line1: ["Dün de geldim. Kapı kapalıydı.", "Tried yesterday. Gate was shut."],
  job2: ["Sağlık görevlisi", "Medic"],
  line2: ["Nöbeti devralmam lazım.", "I’m due on the ward."],
  job3: ["Kurye", "Courier"],
  line3: ["Şu zarfı içeri verseniz yeter.", "Just get this envelope inside."],
  job4: ["Tohum arşivcisi", "Seed archivist"],
  line4: ["Bana böyle verdiler.", "It came like that."],
  job5: ["Elektrikçi", "Electrician"],
  line5: ["Sigortayı yine mi attırdılar?", "Blew the fuse again, did they?"],
  job6: ["Terzi", "Tailor"],
  line6: ["Tünel açıktı. Oradan kestim.", "The tunnel was open. I cut through."],
  job7: ["Maden işçisi", "Miner"],
  line7: ["Ceketi çıkarayım mı?", "Should I take my coat off?"],
  job8: ["Telsizci", "Radio operator"],
  line8: ["Revire gittim. Kimse yoktu.", "The infirmary was empty."],
  job9: ["Kaynakçı", "Welder"],
  line9: ["Gözlüğü çantaya koydum.", "My goggles are in the bag."],
  job10: ["Hemşire", "Nurse"],
  line10: ["Sedye nereden girecek?", "Which way for the stretcher?"],
  job11: ["Gece bekçisi", "Night guard"],
  line11: ["Bir de şu cebime tutun.", "Try this pocket, too."],
  job12: ["Tamirci", "Mechanic"],
  line12: ["İki aktarma yaptım. Ne oldu?", "I changed buses twice. Why?"],
  job13: ["Eczacı", "Pharmacist"],
  line13: ["Kaşeyi iki kere bastılar.", "They stamped it twice."],
  job14: ["Şoför", "Driver"],
  line14: ["Kamyonu rampada bıraktım.", "Left the truck on the ramp."],
  job15: ["Aşçı", "Cook"],
  line15: ["Önlükle yıkanmış. Okunuyor mu?", "Washed it with my apron. Legible?"],
  job16: ["Tren görevlisi", "Train attendant"],
  line16: ["Son vagonda tek ben vardım.", "Just me in the last car."],
  job17: ["Doktor", "Doctor"],
  line17: ["İçeride kaç yatak boş?", "How many beds are free?"],
  job18: ["Su teknisyeni","Water technician"],
  line18: ["Depoda bir karış su kaldı.","A handspan of water left."],
  job19: ["Erzak tüccarı","Ration trader"],
  line19: ["Yirmi beş. Aramızda kalır.","Twenty-five. Just us two."],
  job20: ["Aşçı","Cook"],
  line20: ["Önlüğümdeki un. Ölçün.","It’s flour. Go on, scan me."],
  job21: ["Pompa ustası","Pump mechanic"],
  line21: ["Yine mi ışıklar gitti?","Lights out again?"],
  job22: ["Terzi","Tailor"],
  line22: ["Kar suyu cebime sızmış.","Snow got into my pocket."],
  job23: ["Tohum bekçisi","Seed keeper"],
  line23: ["Bunlar bahara kalmalı.","These have to last till spring."],
  job24: ["Elektrikçi","Electrician"],
  line24: ["Akü bir saat daha gider.","One hour left on the battery."],
  job25: ["Nöbetçi","Guard"],
  line25: ["Bizim kuleyi boşalttılar.","They cleared out our tower."],
  job26: ["Ebe","Midwife"],
  line26: ["Revir kapısı kilitliydi.","The clinic was locked."],
  job27: ["Telsizci","Radio operator"],
  line27: ["Güney hattı da sustu.","South went quiet too."],
  job28: ["Haritacı","Surveyor"],
  line28: ["Bir yol daha buldum.","I found another way in."],
  job29: ["Kapı ustası","Gate fitter"],
  line29: ["Senden sonra kapatırım.","I’ll seal it once you’re in."]
};
let lang = "tr";
const LANGUAGE_KEY = "sinir-kontrolu-2048:language";
try { if (localStorage.getItem(LANGUAGE_KEY) === "en") lang = "en"; } catch {}
function t(key, ...values) {
  const value = COPY[key][lang === "en" ? 1 : 0];
  return values.length ? value.replace(/\{(\d+)\}/g, (_, n) => values[n]) : value;
}

// Dose values use tenths of mSv, including readings just below the cutoff.
const DAYS = [
  { date: "2048-12-17", temperature: "−18°C" },
  { date: "2048-12-18", temperature: "−21°C" },
  { date: "2048-12-19", temperature: "−24°C" },
  { date: "2048-12-20", temperature: "−26°C" },
  { date: "2048-12-21", temperature: "−29°C" }
];
const REGIONS = ["A-01", "B-02", "C-03"];
const LIMIT = 30;
const COST = 20;
const PASS = "GEÇERLİ";
const PER_DAY = 6;
const AWARD = 10;
const PENALTY = 15;
const BRIBE = 25;

function file(name, job, line, region, expiry, dose, { seal = PASS, medical = false, origin = region, event = null } = {}) {
  return { name, job, line, region, expiry, dose, seal, medical, origin, event };
}
const CASES = [
  [
    file("Mira Voss", "job0", "line0", "A-01", "2049-03-12", 4),
    file("Aras Demir", "job1", "line1", "B-02", "2048-12-16", 17),
    file("Lena Koral", "job2", "line2", "C-03", "2048-12-17", 9),
    file("Bora Yalın", "job3", "line3", "D-04", "2049-06-01", 7),
    file("Nehir Sarp", "job4", "line4", "A-01", "2049-01-24", 16, { seal: "GEÇERSİZ" }),
    file("Ozan Eren", "job5", "line5", "B-02", "2050-02-08", 22)
  ],
  [
    file("Feride Er", "job6", "line6", "B-02", "2049-02-02", 30),
    file("Kerem Ak", "job7", "line7", "C-03", "2048-12-18", 29, { medical: true }),
    file("Sema Tan", "job8", "line8", "C-03", "2049-04-14", 5, { event: "antenna" }),
    file("Timur Arı", "job9", "line9", "A-01", "2049-03-21", 12),
    file("Ada Kurt", "job10", "line10", "C-03", "2049-01-05", 4, { medical: true }),
    file("Vedat Can", "job11", "line11", "A-01", "2048-12-31", 42)
  ],
  [
    file("Yavuz Ergin", "job12", "line12", "A-01", "2049-01-11", 13, { origin: "B-02" }),
    file("İnci Soy", "job13", "line13", "C-03", "2049-09-30", 20, { seal: "ŞÜPHELİ", medical: true, event: "insulin" }),
    file("Rıza Tunç", "job14", "line14", "B-02", "2048-12-19", 28),
    file("Leyla Şen", "job15", "line15", "B-02", "2049-02-15", 2, { seal: "SİLİNMİŞ" }),
    file("Baran Koç", "job16", "line16", "A-01", "2049-05-12", 37),
    file("Selma Acar", "job17", "line17", "C-03", "2050-04-01", 11, { medical: true })
  ],
  [
    file("Halim Su", "job18", "line18", "C-03", "2048-12-20", 29, { medical: true }),
    file("Nora Keskin", "job19", "line19", "B-02", "2048-12-19", 11, { event: "bribe" }),
    file("Cem Aydın", "job20", "line20", "A-01", "2049-02-17", 30),
    file("Esra Mutlu", "job21", "line21", "B-02", "2048-12-20", 28),
    file("Nuri Yaz", "job22", "line22", "C-03", "2049-01-04", 22, { medical: true, seal: "SİLİNMİŞ" }),
    file("Duru Akay", "job23", "line23", "A-01", "2049-03-02", 29)
  ],
  [
    file("Emel Yurt", "job24", "line24", "C-03", "2048-12-21", 29, { medical: true }),
    file("Nazım Akın", "job25", "line25", "B-02", "2049-01-12", 26, { origin: "A-01" }),
    file("Ela Öz", "job26", "line26", "C-03", "2048-12-21", 27),
    file("Mert Ekin", "job27", "line27", "A-01", "2049-02-21", 29),
    file("İpek Sarı", "job28", "line28", "B-02", "2049-03-07", 28, { seal: "ŞÜPHELİ" }),
    file("Orhan Taş", "job29", "line29", "A-01", "2048-12-21", 29)
  ]
];

const pad = value => String(value).padStart(2, "0");
const doseLabel = value => (value / 10).toFixed(1);
const dayDate = day => DAYS[day - 1]?.date ?? new Date(Date.UTC(2048, 11, 16 + day)).toISOString().slice(0, 10);
const dateLabel = day => day <= DAYS.length ? t("date", dayDate(day).slice(-2)) : dayDate(day);
const doseLimit = (day, endless) => endless ? Math.max(20, LIMIT - Math.max(0, day - 3)) : LIMIT;
const money = (n, plus = false) => (n < 0 ? "−" : n > 0 && plus ? "+" : "") + Math.abs(n) + " " + t("unit");

// Book text and verification use the same cutoffs. Optional scans never alter the result.
function rulesFor(day, endless = false) {
  const date = dayDate(day);
  const limit = doseLimit(day, endless);
  return [
    { title: t("dateRule"), text: t("validFrom", date),
      failure: p => p.expiry < date && t("expired") },
    { title: t("regionsRule"), text: REGIONS.join("  /  "),
      failure: p => !REGIONS.includes(p.region) && t("banned", p.region) },
    { title: t("sealRule"), text: t(day < 3 ? "validSeal" : "unclearSeal"),
      fresh: day === 3, failure: p => p.seal !== PASS && t("sealFailure", t(p.seal).toLocaleLowerCase(lang)) },
    ...(day > 1 ? [
      { title: t("radiation"), text: t("doseRule", doseLabel(limit)), fresh: day === 2 || (endless && day > 3 && limit !== doseLimit(day - 1, true)),
        failure: p => p.dose >= limit && t("unsafe", doseLabel(p.dose), doseLabel(limit)) },
      { title: t("medRule"), text: t("zoneC"), fresh: day === 2,
        failure: p => p.region === "C-03" && !p.medical && t("missing") }
    ] : []),
    ...(day >= 3 ? [
      { title: t("originRule"), text: t("match"), fresh: day === 3,
        failure: p => p.region !== p.origin && t("mismatch", p.origin, p.region) }
    ] : [])
  ];
}

function inspect(day, person, endless = false) {
  for (const rule of rulesFor(day, endless)) {
    const reason = rule.failure(person);
    if (reason) return { valid: false, reason };
  }
  return { valid: true, reason: t("valid") };
}

// Embedded also in the offline build. The release check compares these texts
// to the public Steam mapping without requesting a JSON file over file://.
const ACHIEVEMENTS = [
  {
    "id": "FIRST_SHIFT",
    "tr": {"name":"İlk Vardiyayı Tamamla","description":"İlk günü iflas etmeden bitir."},
    "en": {"name":"First Shift","description":"Finish day one without going broke."}
  },
  {
    "id": "CLEAN_HANDS",
    "tr": {"name":"Temiz Eller","description":"Rüşvet almadan beş günü tamamla."},
    "en": {"name":"Clean Hands","description":"Finish all five days without taking a bribe."}
  },
  {
    "id": "BRIBE_TAKER",
    "tr": {"name":"Karanlık Pazarlık","description":"Nora’nın teklifini kabul et."},
    "en": {"name":"A Shady Deal","description":"Accept Nora’s offer."}
  },
  {
    "id": "MERCIFUL_GUARD",
    "tr": {"name":"Vicdanlı Nöbetçi","description":"Sema veya İnci için kuralı esnet."},
    "en": {"name":"Merciful Guard","description":"Bend the rules for Sema or İnci."}
  },
  {
    "id": "RADIATION_HAWK",
    "tr": {"name":"Geiger Gözcüsü","description":"Yüksek dozu ölç ve geçişi reddet."},
    "en": {"name":"Geiger Watch","description":"Scan a high dose and turn the applicant away."}
  },
  {
    "id": "PERFECT_RUN",
    "tr": {"name":"Kusursuz Vardiya","description":"30 doğru ve 200 krediyle Örnek Memur ol."},
    "en": {"name":"Perfect Shift","description":"Earn Model Officer with 30 correct calls and 200 CR."}
  },
  {
    "id": "SURVIVOR_FIVE",
    "tr": {"name":"Beş Gün Hayatta","description":"Beş günü iflas etmeden bitir."},
    "en": {"name":"Five Days Alive","description":"Get through five days without going broke."}
  },
  {
    "id": "BANKRUPT_SHIFT",
    "tr": {"name":"Kasa Çöktü","description":"Vardiyayı iflasla bitir."},
    "en": {"name":"Empty Till","description":"End a shift in bankruptcy."}
  }
];
const awardById = new Map(ACHIEVEMENTS.map(a => [a.id, a]));

// Storing the settled counts makes both charging and restoring a report idempotent.
// Shuffle identities separately from permit faults. Store the order and six
// case seeds so a reload never changes the visitor or the result of a scan.
const PEOPLE = CASES.flat();
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
function newDeck(previous) {
  const deck = shuffle(PEOPLE.map((_, i) => i));
  if (previous) {
    // Don't bring anyone from yesterday straight back on a cycle boundary.
    const last = previous.slice(-PER_DAY);
    for (let i = 0; i < PER_DAY; i++) if (last.includes(deck[i])) {
      const j = deck.findIndex((id, n) => n >= PER_DAY && !last.includes(id));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
  }
  return deck;
}
function dailyPermits(day) {
  const faults = shuffle([1, 2, 3, ...(day > 1 ? [4, 5] : []), ...(day > 2 ? [6] : [])]);
  const count = Math.min(faults.length, 2 + Math.floor(Math.random() * 3));
  return shuffle(Array.from({length:PER_DAY}, (_, i) =>
    (i < count ? faults[i] : 0) + 10 * Math.floor(Math.random() * 10000)));
}
function caseId(s, i) {
  const index = (s.day - 1) * PER_DAY + i;
  return s.endless ? s.deck[index % PEOPLE.length] : index;
}
function applicant(s, i) {
  const person = PEOPLE[caseId(s, i)];
  if (!s.endless) return person;
  const fault = s.permits[i] % 10;
  const seed = Math.floor(s.permits[i] / 10);
  const limit = doseLimit(s.day, true);
  const region = fault === 2 ? "D-04" : fault === 5 ? "C-03" : REGIONS[seed % 3];
  return { ...person, event: null, line: person.event === "bribe" ? "tradeLine" : person.line,
    expiry: dayDate(s.day + (fault === 1 ? -1 : seed % 7)),
    seal: fault !== 3 ? PASS : s.day < 3 ? "GEÇERSİZ" : seed % 2 ? "ŞÜPHELİ" : "SİLİNMİŞ",
    dose: fault === 4 ? limit + seed % 10 : 1 + Math.floor(seed / 3) % (limit - 1),
    origin: fault === 6 ? REGIONS[(seed + 1) % 3] : region,
    region, medical: fault !== 5 && (region === "C-03" || seed % 2 === 1) };
}

const morningAir = air => Math.min(100, air + 10);

function newShift(day = 1, carry = 0, sound = true, previous = null) {
  const endless = previous?.endless === true;
  return { day, carry, sound, correct: 0, wrong: 0, scanned: false, credits: carry,
    airQuality: morningAir(previous?.airQuality ?? 100),
    bestEndlessDay: Math.max(previous?.bestEndlessDay ?? 0, endless ? day : 0),
    bestEndlessCorrect: previous?.bestEndlessCorrect ?? 0,
    ...(endless ? { endless: true, deck: (day - 1) % DAYS.length ? previous.deck : newDeck(previous.deck),
      permits: dailyPermits(day) } : { endlessShift: previous?.endlessShift ?? null }),
    active: true, streak: previous?.streak ?? 0, longest: previous?.longest ?? 0,
    partial: previous?.partial ?? false, briefed: false, surgeSeen: false,
    choices: { ...previous?.choices }, filed: false,
    achievements: [...(previous?.achievements ?? [])], history: [...(previous?.history ?? [])] };
}
const processed = record => record.correct + record.wrong;
const settled = record => processed(record) === PER_DAY;
const bribeIncome = s => s.day === 4 && s.choices.bribe ? BRIBE : 0;
const netChange = s => s.correct * AWARD - s.wrong * PENALTY + bribeIncome(s) - (settled(s) ? COST : 0);
const SAVE = "sinir-kontrolu-2048:shift-v5";
const CAMPAIGN_SAVE = "sinir-kontrolu-2048:shift-v4";
const OLD_SAVE = "sinir-kontrolu-2048:shift-v3";
const PREVIOUS_SAVE = "sinir-kontrolu-2048:shift-v2";

// A wrong decision costs 15 instead of earning 10. That 25-credit gap also
// recovers the exact prior totals of v0.2 saves, which stored only the carry.
function totals(s) {
  const prior = s.day - 1;
  // From day five, remove the one-off cash payment from the opening balance
  // before inferring errors. It must never erase the misconduct from the tally.
  const bonus = s.day > 4 && s.choices.bribe ? BRIBE : 0;
  const missed = (prior * (PER_DAY * AWARD - COST) + bonus - s.carry) / (AWARD + PENALTY);
  const wrong = missed + s.wrong;
  const count = prior * PER_DAY + processed(s);
  return { count, wrong, correct: count - wrong };
}
const HIGH_PENALTY = 60;
function assessment(s) {
  const { correct, wrong, count } = totals(s);
  const accuracy = count ? correct / count : 0;
  const severe = wrong * PENALTY >= HIGH_PENALTY;
  const id = severe || accuracy < .65 ? "breach" : accuracy >= .9 && !s.choices.bribe ? "exemplary" : "watch";
  return { rank: t(id), note: t(id + "Note"), id, correct, wrong, severe, percent: Math.round(accuracy * 100) };
}
function score(s, correct, approved) {
  const { event } = applicant(s, processed(s));
  if (event) s.choices[event] = approved;
  if (approved && !correct) s.airQuality = Math.max(0, s.airQuality - 25);
  s[correct ? "correct" : "wrong"]++;
  s.streak = correct ? s.streak + 1 : 0;
  s.longest = Math.max(s.longest, s.streak);
  s.scanned = false;
  s.credits = s.carry + netChange(s);
  if (s.endless) s.bestEndlessCorrect = Math.max(s.bestEndlessCorrect, totals(s).correct);
}
function emptySlot(sound = true) {
  return { ...newShift(1, 0, sound), active: false };
}
const validAir = n => Number.isInteger(n) && n >= 0 && n <= 100;
function validEndless(s) {
  if (!s || s.endless !== true || s.active !== true ||
      ![s.day, s.correct, s.wrong, s.carry, s.credits, s.streak, s.longest].every(Number.isSafeInteger) ||
      s.day < 1 || s.day > 2900000 || !validAir(s.airQuality) ||
      !Array.isArray(s.deck) || s.deck.length !== PEOPLE.length || new Set(s.deck).size !== PEOPLE.length ||
      !s.deck.every(id => Number.isInteger(id) && id >= 0 && id < PEOPLE.length) ||
      !Array.isArray(s.permits) || s.permits.length !== PER_DAY ||
      !s.permits.every(n => Number.isInteger(n) && n >= 0 && n < 100000 && n % 10 <= (s.day === 1 ? 3 : s.day === 2 ? 5 : 6)) ||
      typeof s.scanned !== "boolean" || typeof s.briefed !== "boolean" ||
      (!s.briefed && (processed(s) || s.scanned)) || (s.scanned && finished(s)) ||
      !s.choices || Object.keys(s.choices).length || s.correct < 0 || s.wrong < 0 ||
      processed(s) > PER_DAY || (s.scanned && settled(s)) || s.carry < 0 ||
      s.carry > (s.day - 1) * (PER_DAY * AWARD - COST) || s.credits !== s.carry + netChange(s)) return false;
  const {wrong, correct} = totals(s);
  return Number.isInteger(wrong) && wrong >= s.wrong && s.streak >= 0 && s.streak <= s.longest && s.longest <= correct;
}
const MAX_BACKUP_BYTES = 64 * 1024;
const BACKUP_FORMAT = "sinir-kontrolu-2048";
const BACKUP_VERSION = 1;
const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
let readBlocked = false;
let sessionOnly = false;
let repairedSave = false;

// Older slots are upgraded on a detached object. Never change live state while
// checking an import, and never turn an invalid file into a blank valid game.
function parseCampaign(s, source) {
  if (!isRecord(s) || s.endless) return null;
  const legacy = source === PREVIOUS_SAVE;
  if (legacy || source === OLD_SAVE) {
    if (s.day > 3) return null;
    // Legacy saves contain totals only. Leave past events unknown rather than
    // inventing a decision or playing a bulletin in the middle of a queue.
    s.choices = {};
    s.surgeSeen = false;
    s.briefed = processed(s) > 0 || s.scanned;
  }
  if (!s.choices || typeof s.choices !== "object" || Array.isArray(s.choices)
      || typeof s.briefed !== "boolean" || typeof s.surgeSeen !== "boolean"
      || (!s.briefed && (processed(s) || s.scanned))) return null;
  if (DAYS[s.day - 1] && [s.day, s.correct, s.wrong, s.carry, s.credits].every(Number.isSafeInteger)
      && s.correct >= 0 && s.wrong >= 0 && processed(s) <= PER_DAY
      && s.carry >= 0 && s.carry <= (s.day - 1) * (PER_DAY * AWARD - COST)
      && s.credits === s.carry + netChange(s)
      && typeof s.sound === "boolean" && typeof s.scanned === "boolean") {
    const { count, wrong, correct } = totals(s);
    if (!Number.isInteger(wrong) || wrong < s.wrong || (s.scanned && settled(s))) return null;
    const events = CASES.flat().slice(0,count).map(p => p.event);
    if (Object.keys(s.choices).some(key => !events.includes(key) || typeof s.choices[key] !== "boolean")
        || Object.values(s.choices).filter(Boolean).length > wrong
        || (events.includes("bribe") && typeof s.choices.bribe !== "boolean")
        || (s.day === 4 && s.choices.bribe && !s.wrong)) return null;
    if (legacy) {
      if (!count && !s.scanned) return emptySlot(s.sound);
      // The old record lacks decision order. Never guess a streak after a mistake.
      const known = wrong === 0 ? correct : s.wrong === 0 ? s.correct : 0;
      return { ...s, active: true, streak: known, longest: known, partial: wrong > 0 };
    }
    if (typeof s.active === "boolean" && typeof s.partial === "boolean"
        && (s.active || (!count && !s.scanned)) && [s.streak,s.longest].every(Number.isSafeInteger)
        && s.streak >= 0 && s.streak <= s.longest && s.longest <= correct) return s;
  }
  return null;
}
const finished = s => s.airQuality <= 0 || (s.endless ? s.credits < 0 :
  settled(s) && (s.credits < 0 || s.day === DAYS.length));

// The report previews the next briefing only when a new day will start.
function shiftBrief(s, report) {
  if (!s.endless) return null;
  const tomorrow = report && !finished(s);
  const day = s.day + Number(tomorrow);
  return {
    label: t(tomorrow ? "limitTomorrow" : "limitToday"),
    limit: day === 1 ? t("noLimit") : doseLabel(doseLimit(day, true)) + " mSv",
    bestDay: s.bestEndlessDay, bestCorrect: s.bestEndlessCorrect
  };
}
function validSummary(row) {
  return row && Number.isSafeInteger(row.date) && row.date > 0 && row.date < 8640000000000000
    && Number.isInteger(row.day) && row.day >= 1 && row.day <= (row.endless === true ? 2900000 : DAYS.length)
    && Number.isInteger(row.correct) && Number.isInteger(row.wrong)
    && row.correct >= 0 && row.wrong >= 0 && processed(row) <= row.day * PER_DAY
    && (row.endless || row.rank === "contaminated" ? processed(row) > (row.day - 1) * PER_DAY : processed(row) === row.day * PER_DAY)
    && Number.isSafeInteger(row.credits) && typeof row.bribe === "boolean"
    && ["failed","contaminated","exemplary","watch","breach"].includes(row.rank);
}

function fileResult(s, rank) {
  if (s.filed) return;
  const { correct, wrong } = totals(s);
  s.history.unshift({ date: Date.now(), day: s.day, credits: s.credits, correct, wrong,
    bribe: !!s.choices.bribe, rank, ...(s.endless ? { endless: true } : {}) });
  s.history.length = Math.min(s.history.length, 5);
  s.filed = true;
}

// Only infer awards backed by a decision or by a settled shift. In particular,
// a stored scan at the desk does not prove how the player used its result.
function recordProgress(s, scannedRejection = false) {
  const earned = [];
  if (s.endless) {
    if (finished(s)) fileResult(s, s.airQuality <= 0 ? "contaminated" : "failed");
    return earned;
  }
  const add = id => {
    if (!s.achievements.includes(id)) {
      s.achievements.push(id);
      earned.push(id);
    }
  };
  if (s.day > 1 || (settled(s) && s.credits >= 0 && s.airQuality > 0)) add("FIRST_SHIFT");
  if (s.choices.antenna || s.choices.insulin) add("MERCIFUL_GUARD");
  if (s.choices.bribe) add("BRIBE_TAKER");
  if (scannedRejection) add("RADIATION_HAWK");
  if (s.airQuality <= 0) {
    fileResult(s, "contaminated");
    return earned;
  }
  if (finished(s)) {
    const failed = s.credits < 0;
    const { id, correct, wrong } = assessment(s);
    if (failed) add("BANKRUPT_SHIFT");
    else {
      add("SURVIVOR_FIVE");
      if (s.choices.bribe === false) add("CLEAN_HANDS");
      if (correct === 30 && s.credits === 200 && id === "exemplary") add("PERFECT_RUN");
    }
    fileResult(s, failed ? "failed" : id);
  }
  return earned;
}
// A local save can be repaired field by field. Portable backups must match
// this schema completely, including the nested run and every archive row.
const storyFields = Object.keys(newShift());
const runFields = storyFields.filter(k => !["endlessShift","sound","achievements","history",
  "bestEndlessDay","bestEndlessCorrect"].includes(k)).concat("endless", "deck", "permits");
const rowFields = ["date","day","credits","correct","wrong","bribe","rank","endless"];
function onlyFields(value, fields) {
  return isRecord(value) && Object.keys(value).every(key => fields.includes(key));
}
function usableRun(run) {
  return onlyFields(run, runFields) && isRecord(run.choices) && validEndless(run)
    && typeof run.partial === "boolean" && typeof run.surgeSeen === "boolean"
    && typeof run.filed === "boolean" && run.filed === finished(run);
}
function normalizeShift(raw, source) {
  const s = parseCampaign(raw, source);
  if (!s) return null;
  for (const key of Object.keys(s)) if (!storyFields.includes(key)) delete s[key];
  if (!validAir(s.airQuality)) s.airQuality = 100;
  if (!usableRun(s.endlessShift)) s.endlessShift = null;
  for (const key of ["bestEndlessDay", "bestEndlessCorrect"]) {
    if (!Number.isSafeInteger(s[key]) || s[key] < 0) s[key] = 0;
  }
  if (s.endlessShift) {
    s.bestEndlessDay = Math.max(s.bestEndlessDay, s.endlessShift.day);
    s.bestEndlessCorrect = Math.max(s.bestEndlessCorrect, totals(s.endlessShift).correct);
  }
  s.achievements = Array.isArray(s.achievements)
    ? [...new Set(s.achievements.filter(id => awardById.has(id)))] : [];
  s.history = Array.isArray(s.history) ? s.history.filter(row => onlyFields(row, rowFields)
    && (row.endless === undefined || typeof row.endless === "boolean") && validSummary(row)).slice(0, 5) : [];
  s.filed = s.filed === true && finished(s) && s.history.length > 0;
  recordProgress(s);
  return s;
}

function loadShift() {
  readBlocked = repairedSave = false;
  for (const key of [SAVE, CAMPAIGN_SAVE, OLD_SAVE, PREVIOUS_SAVE]) {
    let value;
    try {
      value = localStorage.getItem(key);
    } catch {
      // If reads alone are blocked, don't overwrite an unseen valid slot.
      readBlocked = true;
      break;
    }
    if (value === null) continue;
    try {
      if (value.length > MAX_BACKUP_BYTES) throw new Error("Size");
      const raw = JSON.parse(value);
      const current = key === SAVE && isRecord(raw) && "airQuality" in raw;
      const before = current ? JSON.stringify(raw) : null;
      const result = normalizeShift(raw, key);
      if (result) {
        repairedSave = current && before !== JSON.stringify(result);
        return result;
      }
    } catch { /* The notification below also covers truncated JSON. */ }
    repairedSave = true;
    break;
  }
  return emptySlot();
}
function profile(s) {
  const { sound, achievements, history, bestEndlessDay, bestEndlessCorrect } = s;
  return { sound, achievements, history, bestEndlessDay, bestEndlessCorrect };
}
function resetProgress(s, active = false) {
  if (s.endless) return newShift(1, 0, s.sound, { ...profile(s), endless:true });
  const clean = active ? newShift(1, 0, s.sound) : emptySlot(s.sound);
  return Object.assign(clean, profile(s), { endlessShift: s.endlessShift });
}
// Keep the v5 story at the root. Both slots share a single atomic save and
// profile, including the last five endings, irrespective of the active mode.
let parkedStory;
function snapshot(story, run) {
  if (!run.endless) return run;
  const endlessShift = { ...run };
  const shared = profile(run);
  for (const key of Object.keys(shared)) delete endlessShift[key];
  return { ...story, ...shared, endlessShift };
}
function encodeBackup(story, run) {
  return JSON.stringify({ format: BACKUP_FORMAT, version: BACKUP_VERSION, save: snapshot(story, run) }, null, 2);
}
function decodeBackup(contents) {
  if (typeof contents !== "string" || contents.length > MAX_BACKUP_BYTES) return null;
  try {
    const data = JSON.parse(contents);
    if (!onlyFields(data, ["format","version","save"]) || data.format !== BACKUP_FORMAT ||
        data.version !== BACKUP_VERSION || !onlyFields(data.save, storyFields)) return null;
    const raw = data.save;
    if (Object.keys(raw).length !== storyFields.length || raw.bestEndlessDay > 2900000 ||
        raw.bestEndlessCorrect > raw.bestEndlessDay * PER_DAY ||
        (!raw.active && (raw.briefed || raw.airQuality !== 100)) ||
        (raw.scanned && finished(raw))) return null;
    const before = JSON.stringify(raw);
    const checked = normalizeShift(raw, SAVE);
    return checked && before === JSON.stringify(checked) ? checked : null;
  } catch { return null; }
}

// The active shift and the parked story are authoritative in memory. Menus,
// downloads and mode switches never read stale data after a failed write.
function persist(story, run) {
  if (readBlocked) return false;
  try {
    localStorage.setItem(SAVE, JSON.stringify(snapshot(story, run)));
    return true;
  } catch { return false; }
}
function storageNote() {
  const menu = $("menu-warning");
  const note = sessionOnly ? "storageLong" : repairedSave ? (state.active ? "repairedPart" : "repaired") : "";
  menu.hidden = !note;
  menu.textContent = note ? t(note) : "";
  $("storage-warning").hidden = !sessionOnly;
}
function save() {
  // Don't overwrite an unreadable original just by opening the title screen.
  sessionOnly = !repairedSave && !persist(parkedStory, state);
  storageNote();
}

// The generated manifest embeds optional recordings, also usable over file://.
const ENABLE_EXTERNAL_AUDIO = Object.keys(window.SINIR_AUDIO || {}).length > 0;

// Four short paths from the desk to the side walls and back. No feedback,
// impulse file or processing of the stereo beds. Each ear gets a 12% send.
function createShelterRoom(ctx) {
  const input = ctx.createBiquadFilter();
  input.type = "lowpass";
  input.frequency.value = 3650;
  input.Q.value = -3;
  const walls = ctx.createChannelMerger(2);
  for (const [seconds, weight, ear] of [
    [.011, .076, 0], [.017, .071, 1], [.032, .049, 1], [.047, .044, 0]
  ]) {
    const tap = ctx.createDelay(.05);
    const send = ctx.createGain();
    tap.delayTime.value = seconds;
    send.gain.value = weight;
    input.connect(tap);
    tap.connect(send);
    send.connect(walls, 0, ear);
  }
  walls.connect(ctx.destination);
  return {
    input,
    disconnect() {
      // Discard queued reflections too, even on a rapid off/on toggle.
      walls.disconnect();
      input.disconnect();
    }
  };
}

function createFoley() {
  const rate = 24000;
  const tau = 2 * Math.PI;
  // Keep sound texture independent of the applicant shuffle.
  let seed = (Math.random() * 4294967296) >>> 0;
  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  }
  const cutoff = { paper: 9300, stamp: 7300, geiger: 7900, radio: 4380 };
  const headroom = { paper: .15, stamp: .35, geiger: .14, radio: .16 };
  const airCutoff = [9500, 780, 390];
  let room = null;
  const clips = new Map();
  const playing = new Set();
  const beds = new Map();
  const loops = new Map();
  let airStage = 0;
  let atDesk = false;
  let ready = Promise.resolve([]);
  let enabled = false;
  let paused = false;
  let context = null;

  // Decode off the playback path. Until a sample is ready its own synth stays active.
  async function loadClip(decoder, name, seconds, peak, minimum = 0) {
    try {
      const uri = window.SINIR_AUDIO[name];
      const prefix = "data:audio/mpeg;base64,";
      const limit = minimum ? (name === "music" ? 5 : 2) * 1024 * 1024 : 256 * 1024;
      if (typeof uri !== "string" || !uri.startsWith(prefix) ||
          uri.length > prefix.length + 4 * Math.ceil(limit / 3)) return;
      const raw = atob(uri.slice(prefix.length));
      const bytes = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
      const decoded = await decoder.decodeAudioData(bytes.buffer);
      if (decoded.sampleRate !== rate || !decoded.length || decoded.duration < minimum - .05 ||
          decoded.duration > (minimum ? seconds + .15 : 4)) return;
      const left = decoded.getChannelData(0);
      const right = decoded.numberOfChannels > 1 ? decoded.getChannelData(1) : left;
      let start = 0;
      if (!minimum) while (start < left.length && Math.abs(left[start] + right[start]) < .002) start++;
      const length = Math.min(left.length - start, Math.round(seconds * rate));
      if (length < 48) return;
      const buffer = minimum && decoder.createBuffer(Math.min(2, decoded.numberOfChannels), length, rate);
      const pcm = buffer ? buffer.getChannelData(0) : new Float32Array(length);
      const other = buffer && buffer.numberOfChannels === 2 ? buffer.getChannelData(1) : null;
      let max = 0;
      for (let i = 0; i < length; i++) {
        pcm[i] = buffer ? left[i] : (left[start + i] + right[start + i]) * .5;
        if (other) other[i] = right[i];
        max = Math.max(max, Math.abs(pcm[i]), other ? Math.abs(other[i]) : 0);
      }
      if (!Number.isFinite(max) || max < .003) return;
      const fade = Math.min(minimum ? .003 * rate : 240, length / 5);
      for (let i = 0; i < length; i++) {
        const gain = (peak / max) * Math.min(1, (length - 1 - i) / fade, minimum ? i / fade : 1);
        pcm[i] *= gain;
        if (other) other[i] *= gain;
      }
      if (buffer) {
        beds.set(name, buffer);
        syncLoops();
      } else {
        clips.set(name, pcm);
      }
    } catch { /* A broken or unsupported recording leaves its synth in place. */ }
  }

  if (ENABLE_EXTERNAL_AUDIO) {
    try {
      const decoder = new window.OfflineAudioContext(1, 1, rate);
      ready = Promise.all([
        loadClip(decoder, "paper", .8, .135),
        loadClip(decoder, "stamp", .60, .32),
        loadClip(decoder, "stamp_approve", .24, .32),
        loadClip(decoder, "stamp_reject", .24, .32),
        loadClip(decoder, "geiger", .018, .103),
        loadClip(decoder, "geiger_tick", .018, .103),
        loadClip(decoder, "alarm_soft", .5, .074),
        loadClip(decoder, "radio", 1.5, .145)
      ]).then(async () => {
        // Keep only one long stereo decode in memory at a time.
        await loadClip(decoder, "ambience", 45, .026, 20);
        await loadClip(decoder, "music", 120, .031, 60);
        return [...clips.keys(), ...beds.keys()];
      });
    } catch { /* Playback still works in browsers without offline decoding. */ }
  }

  function unlock(forPreview = false) {
    if (!enabled || (paused && !forPreview)) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!context || context.state === "closed") {
        stopAll();
        context = new Audio();
      }
      // A preview may immediately follow an ESC suspend that is still pending.
      if (forPreview || context.state !== "running") context.resume().catch(() => {});
      syncLoops();
    } catch { /* The desk also works without audio hardware. */ }
  }

  function silence(sources) {
    for (const { source, level, filter } of sources.values()) {
      try {
        source.onended = null;
        source.disconnect();
        level?.disconnect();
        filter?.disconnect();
        source.stop();
      } catch { /* Already silent. */ }
    }
    sources.clear();
  }

  // Bring the machinery forward while withdrawing the music. Leave the
  // paper, counter and decision cues independent of air quality.
  function bedLevel(name) {
    return 1 + (name === "ambience" ? .12 : -.12) * airStage;
  }

  function setAir(value) {
    const next = value <= 25 ? 2 : value <= 50 ? 1 : 0;
    if (next === airStage) return;
    airStage = next;
    for (const [name, { level, filter }] of loops) {
      // Exponential approach, 95% of the change in 1.2 seconds.
      try {
        const now = context.currentTime;
        level.gain.setTargetAtTime(bedLevel(name), now, .4);
        filter?.frequency.setTargetAtTime(airCutoff[airStage], now, .4);
      }
      catch { /* A closed audio context must not interrupt scoring. */ }
    }
  }

  function lowpass(hz) {
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = Math.min(hz, context.sampleRate * .48);
    filter.Q.value = -3;
    return filter;
  }

  function syncLoops() {
    if (!atDesk || !enabled || !context || context.state === "closed") return silence(loops);
    if (paused) return;
    for (const [name, buffer] of beds) {
      if (loops.has(name)) continue;
      try {
        const source = context.createBufferSource();
        const level = context.createGain();
        level.gain.value = bedLevel(name);
        source.buffer = buffer;
        source.loop = true;
        source.connect(level);
        const filter = name === "ambience" ? lowpass(airCutoff[airStage]) : null;
        if (filter) level.connect(filter);
        (filter || level).connect(context.destination);
        source.start();
        loops.set(name, { source, level, filter });
      } catch { /* Short effects remain available if a background track fails. */ }
    }
  }

  function desk(active) {
    atDesk = active;
    syncLoops();
  }

  function stopAll() {
    silence(playing);
    silence(loops);
    room?.disconnect();
    room = null;
  }

  function suspendOutput() {
    if (!context) return;
    try { context.suspend().catch(() => { if (paused) stopAll(); }); }
    catch { stopAll(); }
  }

  function pause() {
    if (paused) return;
    paused = true;
    suspendOutput();
  }

  function resume() {
    if (!paused) return;
    paused = false;
    if (!enabled || !context) return;
    // Queue a resume even if a previous suspend has not settled yet.
    try { context.resume().catch(() => {}); }
    catch { /* A later user gesture can unlock playback. */ }
    syncLoops();
  }

  function play(key, duration, render) {
    if (!enabled || (paused && key !== "preview") || !context || context.state === "closed") return;
    try {
      // Reuse decoded clips, but never freeze the noise, contacts or scan
      // timing in a cached take. Only one short source per gesture.
      const buffer = context.createBuffer(1, Math.round(duration * rate), rate);
      const samples = buffer.getChannelData(0);
      function layer(start, length, sample) {
        const offset = Math.round(start * rate);
        const size = Math.min(samples.length - offset, Math.round(length * rate));
        for (let i = 0; i < size; i++) {
          samples[offset + i] += sample(i / rate, i / size) * Math.min(1, i / 8, (size - 1 - i) / 32);
        }
      }
      function place(clip, at = 0, gain = 1) {
        const offset = Math.round(at * rate);
        const size = Math.min(clip.length, samples.length - offset);
        for (let i = 0; i < size; i++) samples[offset + i] += clip[i] * gain;
      }
      render(layer, place);
      // A replacement MP3 can reinforce a generated transient. Scale the
      // entire gesture in that case, preserving its attack and decay.
      if (key !== "preview") {
        let peak = 0;
        for (const sample of samples) peak = Math.max(peak, Math.abs(sample));
        if (peak > headroom[key]) {
          const trim = headroom[key] / peak;
          for (let i = 0; i < samples.length; i++) samples[i] *= trim;
        }
      }
      const source = context.createBufferSource();
      const effect = { source };
      source.buffer = buffer;
      if (key === "preview") {
        source.connect(context.destination);
      } else {
        source.playbackRate.value = 1 + .04 * noise();
        const filter = effect.filter = lowpass(cutoff[key] * (1 + .08 * noise()));
        const level = effect.level = context.createGain();
        level.gain.value = 10 ** (.8 * noise() / 20);
        source.connect(filter);
        filter.connect(level);
        level.connect(context.destination);
        if (!room) room = createShelterRoom(context);
        level.connect(room.input);
      }
      source.onended = () => {
        playing.delete(effect);
        source.disconnect();
        effect.filter?.disconnect();
        effect.level?.disconnect();
        if (key === "preview" && paused) suspendOutput();
      };
      source.start();
      playing.add(effect);
    } catch { /* An unavailable output must not interrupt a decision. */ }
  }

  // Fibres sliding past the desk edge, followed by the bent corner
  // flattening. Vary the spacing as well as the grain of each stroke.
  function paperEdge(layer) {
    const settle = .267 + .035 * noise();
    for (const [at, span, gain] of [
      [.018, .124, .022], [.112 + .017 * noise(), .133, .015], [settle, .041, .032]
    ]) {
      let last = 0, smooth = 0;
      const pace = 260 + 47 * noise();
      layer(at, span, (t, u) => {
        const fibre = noise();
        smooth += .63 * (fibre - last - smooth);
        last = fibre;
        return gain * smooth * Math.sin(Math.PI * u) * (.8 + .2 * Math.sin(pace * t));
      });
    }
    // Short, uneven crease snaps rather than a continuous wash of noise.
    for (let i = 0; i < 7; i++) {
      const at = .045 + (i + .35 * noise()) * .038;
      const width = .009 + .004 * noise();
      let prev = 0;
      layer(at, width, (t, u) => {
        const edge = .69 * prev + .31 * noise();
        const snap = .15 * (edge - prev) * (1 - u);
        prev = edge;
        return snap;
      });
    }
    layer(settle + .014, .067, t => .022 * Math.exp(-66*t) *
      (noise() + .75 * Math.sin(tau * 288 * t)));
  }

  function paper() {
    const paper = clips.get("paper");
    play("paper", paper ? paper.length / rate : .34, (layer, place) => {
      if (paper) {
        place(paper);
        return paperEdge(layer);
      }
      // Staggered friction strokes, a curling corner, then contact with the desk.
      for (const [at, length, volume] of [[0, .19, .095], [.086, .18, .062], [.208, .095, .086]]) {
        let fast = 0, slow = 0;
        layer(at, length, (t, u) => {
          fast += (.72 - .4 * u) * (noise() - fast);
          slow += .12 * (fast - slow);
          return volume * (fast - slow) * Math.sin(Math.PI * u)
            * (.85 + .17 * Math.sin(173 * t) + .12 * Math.sin(381 * t));
        });
      }
      layer(.236, .1, t => .056 * Math.exp(-49 * t) * Math.sin(tau * (184 - 460 * t) * t));
      paperEdge(layer);
    });
  }

  function tick(layer, start, pitch, volume) {
    layer(start, .012, t => volume * Math.exp(-460 * t)
      * (.64 * Math.sin(tau * pitch * t) + .52 * noise()));
  }

  function preview() {
    // Muting already cleared every queued sound. Only this one quiet Geiger
    // click can play in the pause menu, without resuming the shift.
    unlock(true);
    play("preview", .012, layer => tick(layer, 0, 1840, .09));
  }

  function scan(danger) {
    // Bake the entire pulse train into one buffer, including the gaps.
    play("geiger", .68, (layer, place) => {
      const tickClip = clips.get("geiger_tick") || clips.get("geiger");
      const pulses = danger ? 22 : 6;
      // Partition a fixed scan into irregular bursts, with at least 8 ms
      // of quiet between 18 ms clicks. Never change the dose cue count.
      const gaps = Array.from({ length: pulses - 1 }, () => (.5 + .5 * noise()) ** 3 + .02);
      const spare = (.622 - .026 * gaps.length) / gaps.reduce((sum, v) => sum + v, 0);
      let start = .007;
      for (let i = 0; i < pulses; i++) {
        if (i) start += .026 + gaps[i - 1] * spare;
        if (tickClip) {
          place(tickClip, start, .94 + .12 * noise());
          // The small loudspeaker cone settles after each discharge.
          const pitch = 1180 + 130 * noise();
          layer(start + .0008, .010, t => .014 * Math.exp(-490*t) * Math.sin(tau*pitch*t));
          continue;
        }
        tick(layer, start, 2160 + 420 * noise(), .116 + .032 * noise());
      }
    });
  }

  function stamp(approved, correct) {
    silence(playing);
    const hit = clips.get(approved ? "stamp_approve" : "stamp_reject") || clips.get("stamp");
    const alarm = !correct && clips.get("alarm_soft");
    const duration = Math.max(hit ? hit.length / rate : 0, alarm ? .241 + alarm.length / rate : .395);
    play("stamp", duration, (layer, place) => {
      if (hit) {
        place(hit);
      } else {
        const base = approved ? 93 : 80;
        // Rubber face, desk resonance, and the metal stop on the return stroke.
        layer(0, .034, t => .155 * noise() * Math.exp(-125 * t));
        layer(.003, .166, t => Math.exp(-31 * t) * (
          .24 * Math.sin(tau * (base * t + .32 * (1 - Math.exp(-125 * t))))
          + .081 * Math.sin(tau * 214 * t) + .044 * Math.sin(tau * 367 * t)));
        layer(.086, .064, t => Math.exp(-90 * t) * (.064 * noise() + .058 * Math.sin(tau * 927 * t)));
      }
      // Rubber compresses before the desktop flexes. The guide catches
      // twice as the handle lifts, with a different release time each hit.
      const body = (approved ? 121 : 104) + 3 * noise();
      layer(.002, .157, t => Math.exp(-33*t) * (
        .089 * Math.sin(tau * body * t) + .046 * Math.sin(tau * 243 * t)
        + .026 * Math.sin(tau * 391 * t)));
      const lift = .132 + .023 * noise();
      for (const [at, force] of [[lift, .044], [lift + .024 + .006 * noise(), .023]]) {
        layer(at, .044, t => force * Math.exp(-114*t) *
          (noise() + .55 * Math.sin(tau * 796*t) + .29 * Math.sin(tau * 1928*t)));
      }
      if (alarm) return place(alarm, .241);
      // A small metal detent, with a lower, rougher buzz for a fault.
      const pitch = correct ? 493 : 252;
      layer(.241, .148, t => {
        const angle = tau * pitch * t;
        const ring = Math.sin(angle) + .48 * Math.sin(angle * (correct ? 2.42 : 1.08));
        return .034 * Math.exp(-43*t) * (ring + .53 * noise() * Math.exp(-60*t));
      });
    });
  }

  function radio() {
    const clip = clips.get("radio");
    if (clip) return play("radio", clip.length / rate, (layer, place) => {
      place(clip);
      // Opening static and the relay dropping out as the carrier closes.
      const end = clip.length / rate * (.84 + .04 * noise());
      let low = 0, high = 0;
      for (const [at, span] of [[.026, .143], [end - .071, .073]]) {
        layer(at, span, (t, u) => {
          high += .68 * (noise() - high);
          low += .19 * (high - low);
          return .052 * (high - low) * (1 - u);
        });
      }
      tick(layer, end, 1620, .054);
      layer(end + .003, .049, t => .037 * Math.exp(-94*t) * Math.sin(tau * 473*t));
    });
    play("radio", .39, layer => {
      let low = 0;
      layer(0, .39, t => {
        low += .36 * (noise() - low);
        const burst = Math.exp(-19 * t) + .4 * Math.exp(-29 * Math.abs(t - .29));
        return .21 * low * burst + .032 * Math.sin(tau * 815 * t) * Math.exp(-46 * Math.abs(t - .15));
      });
    });
  }
  return {
    enable(value) {
      enabled = Boolean(value);
      if (!enabled) {
        stopAll();
        if (paused) suspendOutput();
      }
    },
    ready, unlock, preview, paper, scan, stamp, radio, desk, setAir, pause, resume,
    stop() { atDesk = false; airStage = 0; stopAll(); }
  };
}

const audio = createFoley();

// One hand-drawn SVG bust per file number. All colours are local to the portrait.
function portrait(id) {
  // Face width, face height, tilt, skin, jacket, hair, headwear, details.
  const [sx,sy,tilt,tone,fabric,locks,cap,detail] = [
    [1,1,-3,0,0,0,'goggles','tape'], [1.09,1,4,1,1,3,'wool','beard'],
    [.95,.99,2,2,3,2,'bun','medic'], [1.04,.96,-5,3,2,0,'visor','scar'],
    [.98,1.02,4,1,1,1,'hood','glasses'], [1.08,1.03,-1,0,4,0,'crop','moustache'],
    [.99,.96,-4,2,2,4,'wrap','glasses'], [1.13,1.01,1,3,1,0,'helmet','beard'],
    [.94,1,4,0,4,1,'radio','tape'], [1.06,1,-3,2,0,3,'goggles','beard'],
    [.98,.98,-1,3,3,0,'wrap','medic'], [1.07,1.02,3,1,4,4,'visor','moustache'],
    [1.15,.97,-4,0,2,1,'crop','beard'], [.94,1.04,2,2,0,0,'bob','glasses'],
    [1.1,1,1,1,1,3,'radio','moustache'], [1.04,.97,-2,1,2,2,'wool','freckles'],
    [.98,1.02,2,3,4,0,'visor','glasses'], [1,1,-4,0,3,4,'bun','scar'],
    [1.06,.98,3,1,5,0,'watch','goatee'], [.99,1.02,-4,0,2,1,'kerchief','hoops'],
    [1.16,.98,-2,2,6,4,'cook','walrus'], [.96,1,5,3,0,0,'band','grease'],
    [.98,1.04,-5,0,4,3,'part','frames'], [1.02,.97,2,1,7,1,'hood','freckles'],
    [1.03,1.01,-2,2,2,2,'volt','tape'], [1.13,1.02,1,3,4,0,'beret','scar'],
    [.96,.97,-3,1,3,4,'veil','frames'], [1.01,1.05,4,0,1,1,'radio','goatee'],
    [.97,.99,-5,2,5,1,'flight','freckles'], [1.14,.99,3,1,1,3,'gate','beard']
  ][id];
  const ink='#171e1e', dark='#303936', brass='#c89a59', thread='#d9c69b', brick='#8e4836';
  const [skin,lit,warm,shade,deep]=[
    ['#c78b66','#f1c492','#ab634a','#805044','#4e3733'],
    ['#aa7054','#dfaa76','#914c39','#6c3f35','#422e2d'],
    ['#d5a37d','#f4cf9c','#b86f59','#91594a','#573c37'],
    ['#935e45','#c88859','#824732','#62382d','#382727']
  ][tone];
  const [coat,edge]=[
    ['#345150','#64847a'],['#555038','#88815a'],['#6e4033','#a46446'],['#736f5a','#aba482'],
    ['#37424d','#647987'],['#294753','#527d82'],['#78644e','#b89e74'],['#495642','#88916b']
  ][fabric];
  const [hair,sheen]=[['#2c2927','#624739'],['#443127','#8d5638'],['#69442f','#b8854e'],['#3c3b33','#777361'],['#7d7967','#c7b693']][locks];
  const woman=[0,2,4,6,8,10,13,15,17,19,21,23,24,26,28].includes(id);
  const old=[6,11,14,17,20,22,26,29].includes(id);
  const p=(fill,d,stroke='none',w=1.6)=>`<path fill="${fill}" d="${d}" stroke="${stroke}" stroke-width="${w}"/>`;
  const l=(c,d,w=1.3)=>p('none',d,c,w);
  const oval=(x,y,r,h,c,s='none',w=1.6)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const group=(transform,art)=>`<g transform="${transform}">${art}</g>`;
  const lines=(x,y,n,length,color)=>l(color,Array.from({length:n},(_,i)=>`M${x+i*3} ${y+i%3}l-3 ${length-i%3}`).join(''),.9);
  const both=fn=>fn(0)+group('translate(324 0) scale(-1 1)',fn(1));
  const lower=woman?'L203 129 194 150 174 168Q162 176 149 169L128 150 120 130':'L207 127 201 153 179 171Q161 176 145 170L122 154 117 128';
  const iris=['#56716a','#6b4d31','#77837b','#513929'][id%4];
  function eye(right) {
    const t=right?1:-1;
    const angle=[-2,4,9,-6,0,-3,8,1,6,-4,-2,8,4,1,4,-7,-1,5,3,-6,8,1,6,0,-3,8,5,-5,6,2][id];
    return group(`translate(${id%4-2} ${(right?1:0)+(id%3)-1}) rotate(${angle} 140 96)`,
      p(right?shade:warm,'M122 87L135 81 154 88 155 98 148 103 128 101 124 96Z')+
      p(deep,'M122 94L132 89 144 89 151 94 148 100 135 102Z')+
      p(right?'#c1aa87':'#f3d3a4','M126 95Q136 88 148 96L145 98 135 99Z')+
      oval(137+t*(id%3-1),95,4.3,4.2,iris,ink,.9)+oval(137+t*(id%3-1),95,2.5,3,ink)+
      oval(137+t*(id%3-1)-t,93.8,1.05,1.05,'#fff3d2')+
      p(ink,'M122 92L128 92Q139 86 149 96Q137 90 127 96Z')+
      l(deep,'M128 100L134 102 145 101M127 104L136 106 142 104',1)+
      l(right?skin:lit,'M132 100L141 100M127 108L136 109',1)+
      group(`translate(0 ${id%4===1 && right?-3:0}) rotate(${[2,6,8,10,13,17,19,22,26,28].includes(id)?-15:0} 136 84)`,
        p(hair,woman?'M120 87L129 80 139 80 153 85 151 88 132 83Z':'M118 85L129 78 142 79 154 84 151 90 131 84Z',ink,1))+
      (old?l(shade,'M120 98L125 96M118 103L126 99M122 105L126 101M127 110L139 112 145 108'):''));
  }
  const face=both(()=>p(warm,'M116 98Q102 89 108 113L114 126 123 129Z',ink,2)+l(shade,'M111 104L117 108 114 113 119 120',2))+
    p(skin,'M115 92Q110 34 161 31Q216 30 209 94'+lower+'Z',ink,3)+
    p(shade,'M186 46L207 63 208 100 202 127 193 151 173 168 154 171 177 158 181 150 178 141 185 132 180 118 188 109 195 100 195 85 184 73Z')+
    p(lit,'M125 72L152 50 174 49 163 63 159 83 146 79 131 77 122 83Z M121 100L132 110 146 108 150 117 136 114 128 119Z M142 131L155 124 150 134 139 139Z M151 154L164 153 171 155 157 160 150 158Z')+
    p(warm,'M119 112L134 117 146 115 140 124 132 128 123 125Z M177 110L191 107 185 123 178 128 173 120Z')+
    p(shade,'M126 130L135 134 142 149 152 164 131 149Z M171 82L181 86 172 98 168 116 174 122 164 130 155 126 161 106Z')+
    l(deep,'M158 88L155 98M164 86L167 81M154 115L151 122 155 125M174 120L175 124 169 125',1.4)+
    p(lit,'M161 94L163 114 166 120 155 120Z')+
    p(deep,'M151 123L156 122 162 125 169 122 174 124 164 129 158 128Z')+
    both(eye)+l(shade,'M158 130L156 135M165 130L166 134')+
    p(woman?'#934e40':shade,'M143 142L157 136 162 138 166 136 181 142 168 148 155 148Z')+
    l(ink,`M142 ${142+id%3}L155 141 164 142 170 141 181 ${142+id%2}`,1.65)+
    l(skin,'M155 144L166 145',1.5)+p(shade,'M153 150L169 149 166 152 159 153Z')+
    lines(189,119,4,8,deep)+lines(136,143,3,7,shade)+
    (old?l(shade,'M140 69L151 67 172 69 181 67M144 73L160 72 176 74M148 123L142 129 137 144M175 126L183 135 185 146M145 148L148 154M172 154L177 151'):'');
  const moustache=p(hair,'M132 147L144 132 156 128 162 131 167 128 180 133 190 148 174 142 163 138 151 141Z',ink,1)+l(sheen,'M143 138L151 133M147 138L156 132M169 132L178 137');
  function features() {
    switch(detail) {
      case 'goatee': return p(hair,'M141 149L154 157 156 151 168 151 169 157 183 148 178 169 163 178 146 170Z',ink,1.6)+
        lines(150,158,5,8,sheen)+(id===27?moustache:l(shade,'M147 138L158 132M165 132L177 138',2));
      case 'hoops': return both(()=>oval(114,131,6,10,'none',ink,4)+oval(114,131,6,10,'none',brass,2)+oval(113,122,2,2,thread));
      case 'walrus': return p(hair,'M125 151L136 134 153 127 162 132 172 127 186 133 200 151 183 147 188 153 162 139 139 152 142 146Z',ink,2)+
        l(sheen,'M133 145L144 135 154 131M142 142L153 135M169 132L182 141M174 131L187 139',1.7);
      case 'grease': return p('#473830','M124 112L143 121 131 119 144 127 128 122Z M187 73L191 64 193 75 185 81Z')+
        l(deep,'M123 115L134 122M180 112L191 110M148 64L158 67',1.8);
      case 'frames': return both(()=>oval(137,99,14,12,'none',ink,3.2)+oval(137,99,14,12,'none',brass,1.3)+
        l(thread,'M126 94L132 90M128 96L132 93',1.2)+l(ink,'M122 98L112 89',2.2))+
        l(ink,'M151 98Q162 91 173 98',3)+l(brass,'M151 98Q162 91 173 98')+
        (id===22?p(hair,'M142 139L152 132 160 132 160 136Z M164 132L173 133 182 140 164 136Z'):'');
      case 'beard':
        if (id===9) return p(hair,'M122 139L143 155 154 156 155 150 168 150 170 156 178 156 201 142 193 160 174 174 150 174 125 154Z',ink,1.6)+lines(149,160,8,8,sheen);
        return p(hair,'M115 96L125 115 131 132 144 143 154 154 161 150 169 153 183 141 194 126 209 94 207 133 200 158 189 168 172 180 151 179 128 166 119 152Z',ink,2)+
        p(ink,'M194 135L191 155 176 170 164 174 150 171 132 157 148 175 164 181 187 170 202 151 206 125Z')+
        lines(132,149,6,9,sheen)+lines(166,161,5,8,sheen)+moustache;
      case 'moustache': return moustache+lines(153,158,6,5,shade);
      case 'glasses': return both(()=>oval(136,96,18,14,'none',ink,2.5)+l(thread,'M122 90Q129 81 141 84',1.7)+l(ink,'M119 92L111 88',3))+l(ink,'M154 94Q162 90 170 94',2.5);
      case 'tape': return group('rotate(-24 187 117)',p('#d8ba83','M175 112H199V121H175Z','#856444',1)+l('#a28054','M182 113V120M192 113V120')+l(thread,'M176 113H196'));
      case 'scar': return l('#793e33','M128 66L133 79M136 104L140 126M132 109L141 107M135 116L142 114',1.8)+l(lit,'M126 66L131 79M135 105L139 126',.8);
      default: return both(()=>p(shade,'M131 112h2v2h-2zM139 116h2v1h-2zM143 110h2v2h-2zM136 111h1v1h-1zM147 115h2v2h-2z'));
    }
  }
  const mane=woman&&cap!=='wrap'&&cap!=='hood';
  const back=(mane?p(hair,'M110 85Q91 41 136 28Q208 6 216 64L220 107 215 128 226 164 218 159 223 188 192 186 185 148 128 148 113 184 86 187 94 156 86 162 103 116Z',ink,3)+
    l(sheen,'M105 99Q101 137 97 140M207 117L216 158M110 114L102 150',2):'')+
    (cap==='bun'?oval(124,41,34,32,hair,ink,3)+l(sheen,'M99 39Q114 11 139 18M102 29Q119 7 137 15',2):'');
  const bangs=p(hair,'M109 100Q96 46 125 33Q142 17 174 23Q209 23 219 62L212 102 204 106 199 82 176 56 161 68 170 57Q138 80 122 80L117 113Z',ink,2.4)+
    p(sheen,'M112 77Q120 47 156 44L124 62 153 53 117 82 134 58Z M175 41Q198 48 207 68L188 54 200 70Z')+
    l(ink,'M115 63Q111 109 125 121Q119 99 123 83M190 65Q205 74 205 109M126 77Q149 71 160 58',2)+
    l(sheen,'M117 44Q130 31 155 29M121 51Q139 35 150 35M187 38L204 51',1.6);
  const crop=p(hair,'M111 99L106 65 114 39 125 43 123 35 151 23 148 18 182 25 193 23 207 35 216 67 212 103 204 107 200 68 191 55 167 60 139 53 121 65 118 105Z',ink,2.6)+
    p(sheen,'M114 60L123 45 128 47 144 34 141 45 159 32 154 42 175 38 164 48 142 45 119 55Z')+
    lines(182,37,5,12,ink);
  function headwear() {
    switch(cap) {
      case 'watch': return p(coat,'M105 57Q104 15 154 10Q201 6 216 49L215 65Z',ink,3)+
        p(edge,'M112 44Q117 19 155 14L132 24 127 44Z')+
        p('#243435','M101 45L133 39 214 44 219 64 129 59 102 67Z',ink,2.5)+
        lines(112,47,33,10,edge)+oval(171,51,14,14,dark,brass,2)+
        p('#92b4a5','M171 41Q157 58 171 59Q185 58 171 41Z')+l(thread,'M168 50L167 54',2);
      case 'kerchief': return p('#803d31','M106 81L96 54 111 26 149 12 190 17 216 39 216 75 182 54 163 46 129 56Z',ink,3)+
        p('#b06745','M103 54L116 30 143 20 126 38 161 26 124 47Z')+
        l(brass,'M103 62Q166 19 211 58',3)+
        p(brick,'M197 42L210 18 237 13 226 38 245 55 222 56 215 83 205 53Z',ink,2.6)+
        l('#dd9360','M205 40L221 24 214 43 232 50',2)+oval(209,45,7,8,brass,ink,2);
      case 'cook': return p('#b3a587','M110 63L98 32 104 21 133 17 148 10 202 19 218 30 212 60Z',ink,3)+
        p('#776b58','M155 33L183 20 210 31 202 48Z M103 32L133 23 123 34Z')+
        p(thread,'M106 43Q156 26 215 43L214 66Q165 51 107 68Z',ink,2.6)+
        l('#fff0be','M112 48L140 42 178 42',2.2)+lines(189,46,7,11,'#8a7254');
      case 'band': return p('#8b372a','M107 42L166 34 214 48 217 67 161 54 104 64Z',ink,2.6)+
        l('#dd8751','M111 47L158 39 193 46',2)+lines(181,48,8,8,brass)+
        p(brick,'M108 50L86 35 81 45 97 58 78 80 98 76 111 57Z',ink,2)+
        oval(108,55,7,7,'#be5833',ink,2)+l(ink,'M141 27Q130 45 135 65L145 82',3);
      case 'part': return p(hair,'M110 82L99 48 114 24 165 12 185 22 191 17 216 38 213 81 201 66 188 39 172 56 122 64Z',ink,3)+
        p(sheen,'M107 50L118 30 160 18 141 31 174 23 150 39 127 48Z M189 26L207 41 211 65 195 42Z')+
        l(ink,'M116 54Q169 45 182 23M117 59Q166 50 177 39',1.7);
      case 'volt': case 'gate': {
        const enamel=cap==='volt'?'#d5ab61':'#495a55';
        const light=cap==='volt'?'#f7d28a':'#819083';
        const badge=cap==='volt'?p(ink,'M164 19L150 40H160L156 53 174 30H164L170 19Z'):
          oval(162,37,19,18,'#654631',ink,3)+oval(162,37,13,12,'#c78c48',ink,2)+
          p('#fbe5a1','M151 36L155 30 166 28 160 39 152 42Z')+l(ink,'M151 36H173M162 25V49',1.5);
        return p(enamel,'M103 57Q109 15 145 16L149 10 177 10 181 16Q218 22 221 59Z',ink,3)+
          p(light,'M112 50Q116 26 140 21L130 34 127 50Z')+l(ink,'M139 51L147 16M185 51L178 16',2.4)+
          p(enamel,'M96 56L161 51 223 57 231 70 202 68 162 63 92 70Z',ink,3)+
          l(light,'M101 60L159 55 211 59',2)+lines(193,36,6,14,dark)+badge;
      }
      case 'beret': return p('#642f26','M103 55L88 45 94 27 137 8 195 18 220 39 211 58 123 67Z',ink,3)+
        p('#974632','M94 38L101 29 138 13 171 19 132 21Z')+
        p(ink,'M106 56L197 41 214 48 211 60 199 51 109 66Z')+
        p(brass,'M171 21L193 24 191 43 182 50 171 42Z',ink,2)+
        l(ink,'M176 35L182 29 188 35M176 41L182 35 188 41',2.1);
      case 'veil': return p('#60352f','M93 169L99 108 92 54 118 24 158 12 199 21 222 44 232 132 242 179 213 182 204 132 209 91 198 65 159 45 119 61 111 96 120 155Z',ink,3)+
        p('#944f3d','M102 97L99 55 126 28 162 16 136 34 156 31 119 52Z M181 26L210 38 219 66 206 54Z')+
        l(thread,'M101 86Q113 19 197 35M211 57L227 133',2.2);
      case 'flight': return both(()=>p('#553d2f','M110 53L100 69 94 122 108 145 118 134 115 83 125 55Z',ink,2.6)+
          l(brass,'M107 73L101 118 108 135',1.7)+oval(106,117,4,5,brass,ink))+
        p('#805839','M103 61L111 32 142 13 186 12 209 29 221 65 185 49 150 44Z',ink,3)+
        l('#c99859','M110 52L127 30 147 22M165 16L171 42',2.4)+
        p(dark,'M101 57L147 39 212 24 215 36 154 48 104 68Z',ink,2)+
        oval(185,41,21,21,brass,ink,3)+oval(185,41,15,15,'#304543',ink,2)+
        p('#72a09a','M172 39L180 30 192 30 177 49Z')+l(thread,'M175 35L181 31 186 31',2);
      case 'goggles': return group('rotate(-6 162 45)',
        p('#513a2e','M102 52L105 41 153 32 210 32 218 44 217 57 162 52 104 72Z',ink,2)+
        both(()=>oval(133,44,25,20,'#946441',ink,3)+oval(133,44,20,16,'#334144',ink,2)+
          p('#68817b','M116 39Q120 29 138 30L124 51 119 52Z M141 33L132 47 145 37Z')+
          l('#c7c6a1','M117 39Q123 29 136 31M124 32L119 44',1.8)+
          l(brass,'M113 32Q128 18 145 28',1.5))+
        l(ink,'M156 43L168 42',7)+l(brass,'M157 42L166 41',2));
      case 'wool': return p(coat,'M104 69L104 49 115 25 134 14 172 9 196 16 211 38 217 68Z',ink,3)+
        p(edge,'M110 55L119 29 136 18 166 14 141 24 129 43Z')+
        p(coat,'M99 55L112 46 142 44 205 40 219 48 222 74 198 66 128 68 100 77Z',ink,3)+
        lines(112,53,34,14,dark)+l(edge,'M104 57L136 48 200 45',2)+p('#b39769','M179 48H198V61H179Z',ink,1);
      case 'visor': return p(coat,'M103 58L112 30 143 13 186 14 211 31 217 61 169 51Z',ink,3)+
        p(edge,'M110 51L118 32 145 18 154 18 139 29 132 47Z')+
        p(ink,'M106 55L165 44 217 58 221 73 188 76 151 67 100 69 88 67Z')+
        p(coat,'M107 51L155 44 211 55 172 53 129 62 89 67Z',ink,1.8)+l(edge,'M96 63L129 57 154 51',2)+
        l(brass,'M159 25L177 26M160 30L172 30',3);
      case 'radio': return (id===27?p(coat,'M107 41L148 29 214 39 214 56 146 48 107 60Z',ink,2)+lines(119,40,14,9,edge):'')+
        l(ink,'M103 98Q91 11 163 13Q225 13 219 94M219 93L235 14',5)+
        both(()=>p(dark,'M94 84L106 77 115 86 116 122 103 130 92 120Z',ink,3)+l(edge,'M99 90V117',3))+
        l(ink,'M219 116Q219 146 186 146',3)+oval(184,146,7,4,ink);
      case 'helmet': return p('#a67539','M102 62Q103 14 159 12Q213 10 221 63Z',ink,3)+
        p('#daac66','M111 54Q116 22 149 19L128 34 126 54Z')+
        p('#886134','M96 56L158 51 228 58 231 67 96 70Z',ink,3)+oval(161,41,20,20,dark,ink,3)+oval(161,41,14,14,'#8e8b6d',ink,2)+oval(156,37,6,6,thread);
      case 'wrap': case 'hood': return p(coat,'M77 185L92 107 90 66 111 28 145 12 182 15 211 29 235 76 229 138 245 188 207 190 191 161 207 120 202 78 174 54 124 69 114 104 125 155 113 186Z',ink,3)+
        p(edge,'M86 163L98 109 98 70 115 33 140 20 113 65 152 40 113 80 105 129 103 100Z')+
        p(ink,'M191 39L216 70 218 105 228 92 217 149 226 177 203 151 211 109 203 67Z')+
        l(thread,'M97 74L117 35 138 26',1.4);
      default: return '';
    }
  }
  const outer=id%3===0?brick:id%3===1?'#514a3c':'#536766';
  const inner=id%3===0?'#512e27':id%3===1?'#332d29':'#303d3b';
  const jacket=both(side=>p(coat,'M16 249L29 216 43 204 94 183 90 159 108 146 134 159 164 209 164 250Z',ink,3.5)+
    p(ink,'M49 247L67 218 40 231 71 210 90 205 96 183 108 162 148 205 161 250 93 247 119 234 78 225Z')+
    p(side?dark:edge,'M25 238L37 216 95 187 89 199 54 214 72 213 48 222Z')+
    p(coat,'M81 183L98 153 112 149 119 179 160 248 105 222 109 211 87 210Z',ink,3)+
    p(side?dark:edge,'M85 183L98 157 110 154 98 166 95 192 117 208 93 202Z')+
    l(ink,'M42 247L70 222M71 251L89 231M99 183L119 204',2)+
    l(edge,'M95 212L109 215 115 224 137 233M47 211L66 202')+
    oval(103,197,4,4,brass,ink)+lines(75,204,4,5,ink))+
    p(shade,'M131 136L126 176 109 190 159 222 212 189 191 173 188 135Z',ink,2)+
    p(deep,'M127 162L158 198 179 199 188 160Z');
  const scarf=[3,5,7,11,13,16,18,20,22,24,25,27,29].includes(id)?
    p(inner,'M102 167L163 197 216 162 200 208 160 243 120 206Z',ink,3)+
    both(()=>p(coat,'M95 154L154 190 159 238 111 206Z',ink,3)+
      p(edge,'M99 160L153 192 155 211 148 196 109 172 120 189Z')+
      l(ink,'M112 186L143 201 149 218',2)+oval(135,193,4,4,brass,ink))+
    l('#b49c6d','M162 200V233',2):
    p(outer,'M101 165L139 177 167 180 199 170 216 160 213 190 200 210 178 227 155 238 124 209 108 200Z',ink,3)+
    p(inner,'M106 174L131 186 177 190 202 175 174 198 114 188 163 208 209 191 195 207 155 235 128 209 145 215 112 198Z')+
    l(id%3===0?'#d88250':'#998867','M105 169L135 180 152 182M112 192L143 201M128 207L141 212M182 183L202 172',2)+
    l(ink,'M126 185L157 192 192 186M149 223L192 209',1.7)+lines(133,186,5,5,inner);
  const uniform=group('rotate(15 242 221)',p('#b29c72','M219 213H257V237H219Z',ink,2)+
    (fabric===3?l('#863728','M238 216V234M229 225H247',6):
      l(dark,'M223 219H251M223 224H248M223 230H230',2)+l(brick,'M235 230H253',3)))+
    (id%2===0?group('rotate(16 73 213)',p('#69513c','M58 193L83 190 88 255 58 255Z',ink,3)+l('#b38e59','M62 195V248',2)+
      p(dark,'M55 215H88V235H55Z',ink,2)+l('#b19e79','M58 232V218H85V233H58M72 216V227',2)):lines(61,219,8,13,edge));
  // Silhouettes and tools carried on the shoulder closest to the window.
  function tools() {
    switch(cap) {
      case 'watch': return oval(70,217,16,16,'#84744f',ink,3)+oval(70,217,12,12,thread,ink)+
        l(ink,'M62 217V215M65 210L66 212M71 208V210M78 211L76 213M70 217L64 212',1.7)+oval(70,217,2,2,brick);
      case 'kerchief': return p('#533b29','M69 193L83 188 131 246H106Z',ink,2)+
        group('rotate(-36 94 218)',p(brass,'M81 208H106V228H81Z',ink,2)+p(dark,'M85 213H102V223H85Z')+l(thread,'M94 209V218',3));
      case 'cook': return both(()=>p('#a79572','M78 190L92 184 120 246H97Z',ink,2)+
        l(thread,'M82 191L102 240',2)+oval(100,222,4,4,brass,ink));
      case 'band': return p('#858575','M65 230L78 205 78 193 85 187 84 199 91 202 98 193 99 203 91 212 77 235Z',ink,2)+
        l(thread,'M69 228L81 206M93 205L96 201',1.8)+p('#4d392d','M58 223L93 231 91 252H52Z',ink,2);
      case 'part': return p('#d6ac57','M79 191L92 186 119 247H104Z',ink,2)+
        group('rotate(-24 100 221)',l(ink,'M93 196H101M93 201H98M93 206H98M93 211H101M93 216H98M93 221H98M93 226H101M93 231H98M93 236H98',1.8));
      case 'hood': return oval(163,204,15,15,'#2a4039',ink,2)+
        p('#c7b169','M164 214L162 207Q150 208 152 196Q163 197 162 204Q161 193 174 194Q174 206 164 207L165 214Z');
      case 'volt': return both(()=>p('#b78a38','M68 194L83 187 107 247H93Z',ink,2)+
        p(thread,'M79 222L94 216 99 228 84 235Z'))+l(ink,'M121 215H150M175 215H202',2);
      case 'beret': return both(()=>group('rotate(-23 77 206)',p('#303d43','M51 194H102V211H51Z',ink,2)+
        l(brass,'M59 196V209M64 196V209M69 196V209',3)+oval(94,202,3,3,brass)));
      case 'veil': return l(ink,'M62 216Q80 201 105 211Q121 219 120 235',5)+
        l('#9e9781','M62 215Q80 200 104 210',1.8)+oval(120,235,10,10,'#989680',ink,2.5)+oval(120,235,6,6,dark);
      case 'radio': return group('rotate(-9 68 218)',l(ink,'M56 196V155',5)+
        p(dark,'M48 190H86V237H48Z M67 183H79V190H67Z',ink,2.6)+
        l(edge,'M54 199H81M54 204H81M54 209H81M54 214H81',2)+oval(58,226,4,4,brass,ink)+oval(72,226,3,3,brick));
      case 'flight': return group('rotate(-18 73 223)',p('#b49e71','M61 235V171H82V234Z M80 183H91V231H80Z',ink,2)+
        oval(71,171,11,4,thread,ink)+oval(72,171,6,2,shade)+l(thread,'M65 177V222',3)+
        p('#674634','M57 211H93V251H57Z',ink,2)+l(brass,'M59 215H91M59 223H91',2));
      case 'gate': return oval(70,207,13,13,'none',ink,5)+oval(70,207,13,13,'none',brass,2.5)+
        l(ink,'M65 218L58 240M75 218L89 237',6)+l(brass,'M65 218L58 240 65 242M75 218L89 237 96 233M84 231L90 228',3.6);
      default: return '';
    }
  }
  const head=group(`translate(162 102) rotate(${tilt}) scale(${sx} ${sy}) translate(-162 -102)`,back+face+
    (mane?bangs:crop)+features()+headwear());
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 324 242" preserveAspectRatio="xMidYMax meet" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${jacket+head+scarf+uniform+(id>=18?tools():'')}</svg>`;
}

const $ = id => document.getElementById(id);
const focusOn = id => $(id).focus({ preventScroll: true });
const text = (id, value) => { $(id).textContent = value; };
let state = loadShift();
let phase = "title";
let dialog = null;
let displayed;
let decision;
let pausedFocus;

// Each notice has its own three seconds, independent of the decision timer.
const awardQueue = [];
let noticeTimer;
function drawAwards() {
  for (const el of document.querySelectorAll(".award-count"))
    el.textContent = "(" + state.achievements.length + "/" + ACHIEVEMENTS.length + ")";
  if (awardQueue.length) text("award-name", awardById.get(awardQueue[0])[lang].name);
}
function showNotice() {
  const band = $("award-toast");
  band.hidden = !awardQueue.length;
  if (band.hidden) return;
  band.dataset.id = awardQueue[0];
  drawAwards();
  noticeTimer = setTimeout(() => {
    awardQueue.shift();
    showNotice();
  }, 3000);
}
function notifyAwards(ids) {
  if (!ids.length) return;
  const idle = !awardQueue.length;
  awardQueue.push(...ids);
  drawAwards();
  if (idle) showNotice();
}

// Single-colour insignia punched into the officer's file.
const badges = {
  FIRST_SHIFT: "M5 27V5h22v22H5M10 11h12M10 16h4m-3 6 3 3 8-8",
  CLEAN_HANDS: "M16 3 5 7v8q0 9 11 14 11-5 11-14V7ZM10 15l4 4 8-9",
  BRIBE_TAKER: "M3 8h26v16H3ZM7 12l2-1m14 10 2-1M16 11a5 5 0 1 0 .01 10A5 5 0 0 0 16 11",
  MERCIFUL_GUARD: "M16 27 5 16C-1 7 10 1 16 10c6-9 17-3 11 6ZM12 16h8m-4-4v8",
  RADIATION_HAWK: "M3 23a14 14 0 1 1 26 0ZM16 4v4M6 10l3 3m17-3-3 3M16 19l5-8m-9 16h8",
  PERFECT_RUN: "M16 3l4 9 9 1-7 6 2 10-8-5-8 5 2-10-7-6 9-1Z",
  SURVIVOR_FIVE: "M5 24h22M3 28h26M8 23a8 8 0 1 1 16 0M16 4v6M5 10l4 4m18-4-4 4",
  BANKRUPT_SHIFT: "M3 9h26v15H3ZM13 4l-2 11 9-2-4 15M7 14v5m18-5v5"
};
function renderArchive() {
  $("achievement-list").replaceChildren(...ACHIEVEMENTS.map(entry => {
    const unlocked = state.achievements.includes(entry.id);
    const item = document.createElement("li");
    item.dataset.id = entry.id;
    item.classList.toggle("unlocked", unlocked);
    item.innerHTML = '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="' + badges[entry.id] +
      '"/></svg><div><strong></strong><span></span></div><i></i>';
    item.querySelector("strong").textContent = entry[lang].name;
    item.querySelector("span").textContent = entry[lang].description;
    const stamp = item.querySelector("i");
    stamp.textContent = unlocked ? "✓" : "";
    stamp.setAttribute("role", "img");
    stamp.setAttribute("aria-label", t(unlocked ? "unlocked" : "locked"));
    return item;
  }));
  $("history-list").replaceChildren(...state.history.map(row => {
    const tr = document.createElement("tr");
    const date = new Date(row.date);
    const label = [pad(date.getDate()),pad(date.getMonth()+1),date.getFullYear()].join(".");
    const cells = [label,(row.endless ? "∞ " : "") + pad(row.day),money(row.credits),row.correct+" / "+row.wrong,
      t(row.bribe ? "illicit" : "clearRecord"),t(row.rank)];
    for (const value of cells) tr.insertCell().textContent = value;
    tr.cells[0].title = date.toLocaleString(lang);
    tr.classList.toggle("misconduct",row.bribe);
    tr.classList.toggle("insolvent",row.rank === "failed" || row.rank === "contaminated");
    return tr;
  }));
  $("empty-history").hidden = state.history.length > 0;
}
function selectArchiveTab(history) {
  for (const [id, selected] of [["achievements-tab", !history],["history-tab", history]]) {
    $(id).setAttribute("aria-selected", String(selected));
    $(id).tabIndex = selected ? 0 : -1;
  }
  $("awards-page").hidden = history;
  $("history-page").hidden = !history;
  focusOn(history ? "history-tab" : "achievements-tab");
}
function openArchive() {
  if (phase !== "title" && dialog !== "pause") return;
  dialog = "archive";
  text("transfer-status", sessionOnly ? t("storageLong") : "");
  $("title-screen").inert = true;
  $("pause-dialog").hidden = true;
  renderArchive();
  $("archive-dialog").hidden = false;
  selectArchiveTab(false);
}
function closeArchive() {
  fileRequest++;
  $("archive-dialog").hidden = true;
  if (phase === "title") {
    dialog = null;
    $("title-screen").inert = false;
    focusOn("title-awards");
  } else {
    dialog = "pause";
    $("pause-dialog").hidden = false;
    focusOn("pause-awards");
  }
}
function cancelErase() {
  dialog = "archive";
  $("erase-dialog").hidden = true;
  $("archive-dialog").hidden = false;
  focusOn("erase-data");
}
// File reads are asynchronous. Leaving the archive or choosing another file
// invalidates the previous read, including when the archive is opened again.
let fileRequest = 0;
let pendingRestore = null;
function exportSave() {
  if (dialog !== "archive") return;
  try {
    const data = encodeBackup(parkedStory, state);
    const url = URL.createObjectURL(new Blob([data], { type:"application/json" }));
    const link = document.createElement("a");
    link.download = "sinir-kontrolu-2048-" + new Date().toISOString().replace(/[:.]/g,"-") + ".json";
    link.href = url;
    try {
      link.click();
      text("transfer-status", t("exportStarted"));
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    }
  } catch {
    text("transfer-status", t("exportFailed"));
  }
}
async function readBackup() {
  const picker = $("save-file");
  const file = picker.files[0];
  picker.value = "";
  if (!file || dialog !== "archive") return;
  const ticket = ++fileRequest;
  text("transfer-status", t("readBackup"));
  let next = null;
  try {
    if (file.size > 0 && file.size <= MAX_BACKUP_BYTES && /\.json$/i.test(file.name))
      next = decodeBackup(await file.text());
  } catch { /* Unreadable files leave the current session intact. */ }
  if (ticket !== fileRequest || dialog !== "archive") return;
  if (!next) {
    text("transfer-status", t("badBackup"));
    focusOn("import-save");
    return;
  }
  pendingRestore = next;
  dialog = "restore";
  $("archive-dialog").hidden = true;
  $("restore-dialog").hidden = false;
  const summary = slot => slot?.active ? t("dayNumber", slot.day) + " · " + money(slot.credits) : "—";
  text("restore-story", summary(next));
  text("restore-endless", summary(next.endlessShift));
  text("restore-awards", next.achievements.length + " / " + ACHIEVEMENTS.length);
  text("restore-message", t("restoreMessage") + (sessionOnly ? " " + t("restoreTemp") : ""));
  focusOn("cancel-restore");
}
function cancelRestore() {
  pendingRestore = null;
  dialog = "archive";
  $("restore-dialog").hidden = true;
  text("transfer-status", sessionOnly ? t("storageLong") : "");
  $("archive-dialog").hidden = false;
  focusOn("import-save");
}
function replaceProgress(next) {
  cancelTimer();
  resetLamp();
  clearTimeout(noticeTimer);
  awardQueue.length = 0;
  $("award-toast").hidden = true;
  audio.stop();
  audio.resume();
  dialog = null;
  $("erase-dialog").hidden = $("restore-dialog").hidden = true;
  $("console").classList.remove("frozen");
  repairedSave = false;
  state = next;
  pendingRestore = null;
  parkedStory = null;
  showTitle();
}
function eraseArchive() {
  if (dialog !== "erase") return;
  replaceProgress(emptySlot(state.sound));
  // Preserve sound and locale. Never clear unrelated storage on the Pages origin.
  try {
    for (const key of [CAMPAIGN_SAVE,OLD_SAVE,PREVIOUS_SAVE]) localStorage.removeItem(key);
  } catch { /* A restricted browser may only permit in-memory progress. */ }
}

// A single pending transition covers both scans and the delay after stamping.
// Opening a dialog pauses the clock without repeating a decision or a sound.
let pending;
function cancelTimer() {
  if (pending) clearTimeout(pending.handle);
  pending = null;
}
function runTimer() {
  if (!pending) return;
  pending.started = performance.now();
  pending.handle = setTimeout(() => {
    const { finish } = pending;
    pending = null;
    finish();
  }, pending.left);
}
function after(ms, finish) {
  cancelTimer();
  pending = { left: ms, finish };
  runTimer();
}
function freezeTimer() {
  if (!pending) return;
  clearTimeout(pending.handle);
  pending.left = Math.max(0, pending.left - (performance.now() - pending.started));
}

function drawBook() {
  const { day } = state;
  const label = pad(day);
  text("day", label);
  text("station-date", dateLabel(day));
  text("temp", DAYS[(day - 1) % DAYS.length].temperature);
  text("revision", "07-" + label);
  text("chapter-day", (state.endless ? "∞ " : "") + t("dayNumber", day));
  text("chapter-name", t(state.endless && day > 3 ? "endlessRules" : "chapter" + day));
  $("rules").innerHTML = rulesFor(day, state.endless).map((rule, i) =>
    '<li><span>' + pad(i + 1) + '</span><div><h3>' + rule.title +
    (rule.fresh ? '<mark>' + t("new") + '</mark>' : '') + '</h3><p>' + rule.text + '</p></div></li>'
  ).join("");
  $("rules").className = "day-" + Math.min(day, DAYS.length);
  $("airMeter").title = t("airHelp");
}

function drawCounters() {
  const air = state.airQuality;
  audio.setAir(air);
  document.body.dataset.air = air <= 25 ? "critical" : air <= 50 ? "warning" : "normal";
  $("airMeter").setAttribute("aria-valuenow", air);
  text("airValue", air + "%");
  $("airFill").style.width = air + "%";
  text("credits", state.credits + (phase === "stamping" && settled(state) ? COST : 0));
  text("correct", state.correct);
  text("wrong", state.wrong);
  text("remaining", PER_DAY - processed(state));
}
function soundSetting() {
  audio.enable(state.sound);
  const label = t(state.sound ? "unmuted" : "muted");
  for (const id of ["sound", "title-sound", "pause-sound"]) {
    $(id).setAttribute("aria-label", label);
    $(id).setAttribute("aria-pressed", String(state.sound));
  }
  for (const id of ["sound-label", "menu-sound-label"]) text(id, label);
  text("pause-sound-state", t(state.sound ? "on" : "off"));
}
function drawTitle() {
  document.body.dataset.air = "normal";
  text("endlessLabel", t(state.endlessShift && !finished(state.endlessShift) ? "endlessResume" : "endless"));
  text("endlessBest", t("endlessBest", state.bestEndlessDay, state.bestEndlessCorrect));
  $("title-reset").disabled = !state.active;
  text("play-label", t(state.active ? "resume" : "start"));
  const destination = state.airQuality <= 0 ? t("airFail") : !settled(state) ? t("file") + " " + pad(processed(state)+1) + " / 06"
    : t(state.credits < 0 ? "failed" : state.day === DAYS.length ? "finalShort" : "reportShort");
  text("checkpoint", state.active ? t("day") + " " + pad(state.day) + "  /  " + destination + "  /  " + money(state.credits) : "");
}
function showTitle() {
  if (state.endless) {
    state = snapshot(parkedStory, state);
    parkedStory = null;
  }
  phase = "title";
  $("restore-status").hidden = true;
  $("title-screen").hidden = false;
  $("title-screen").inert = false;
  $("console").hidden = true;
  localize();
  save();
  focusOn("title-play");
}
function returnToMenu() {
  if (dialog !== "pause" && phase !== "report") return;
  cancelTimer();
  resetLamp();
  audio.stop();
  audio.resume();
  dialog = null;
  clearTimeout(noticeTimer);
  awardQueue.length = 0;
  $("award-toast").hidden = $("pause-dialog").hidden = $("day-report").hidden = true;
  $("console").classList.remove("frozen");
  showTitle();
}
function startEndless() {
  if (dialog || (phase !== "title" && phase !== "final")) return;
  // A queued campaign award must not appear to have been earned in this mode.
  clearTimeout(noticeTimer);
  awardQueue.length = 0;
  $("award-toast").hidden = true;
  parkedStory = state;
  const slot = state.endlessShift;
  const run = slot && !finished(slot) ? { ...slot, ...profile(state) }
    : newShift(1, 0, state.sound, { ...profile(state), endless: true });
  startShift(run);
}

function meter() {
  const showing = decision ? decision.scanned : state.scanned;
  const hot = showing && displayed.dose >= doseLimit(state.day, state.endless);
  const scanning = phase === "scanning";
  $("meter").className = "display" + (hot ? " danger" : scanning ? " scanning" : "");
  text("dose", showing ? doseLabel(displayed.dose) : "---");
  text("warning", t(scanning ? "scanning" : !showing ? "standby" : hot ? "hot" : "safe"));
  $("meter").style.setProperty("--reading", showing ? Math.min(100, displayed.dose * 2) + "%" : "0%");
  $("scan").disabled = showing || phase !== "review";
}
function scan() {
  if (dialog || phase !== "review" || state.scanned) return;
  phase = "scanning";
  if (document.activeElement === $("scan")) focusOn("console");
  meter();
  after(680, () => {
    state.scanned = true;
    phase = "review";
    meter();
    save();
  });
  audio.unlock();
  audio.scan(displayed.dose >= doseLimit(state.day, state.endless));
}

function drawApplicantText() {
  const p = displayed;
  $("feedback").classList.toggle("offer", Boolean(p.event && !decision));
  text("applicant-role", t(p.job));
  text("dialogue", "“" + t(p.line) + "”");
  text("doc-seal", t(p.seal));
  text("medical", t(p.medical ? "yes" : "no"));
  if (decision) {
    const { approved, correct } = decision;
    text("decision-stamp", t(approved ? "approved" : "rejected"));
    const income = approved && p.event === "bribe" ? BRIBE : 0;
    text("status-label", t(correct ? "ok" : "error") + "  " + money(correct ? AWARD : income - PENALTY, true));
    text("feedback", p.event ? t(p.event + (approved ? "Accepted" : "Denied")) : inspect(state.day, p, state.endless).reason);
  } else {
    text("status-label", t("file") + " " + pad(Math.min(processed(state)+1, PER_DAY)) + " / 06");
    text("feedback", state.endless && state.day > 3 ? t("endlessHint", doseLabel(doseLimit(state.day, true)))
      : t(p.event ? p.event + "Offer" : "hint" + state.day));
  }
  meter();
}
let lampTimer;
function resetLamp() {
  clearTimeout(lampTimer);
  $("console").classList.remove("surge");
}
function enterDesk() {
  phase = "review";
  $("radio-bulletin").hidden = true;
  $("console").inert = false;
  if (!state.briefed) {
    state.briefed = true;
    save();
  }
  if (!state.endless && state.day === 4 && processed(state) === 3 && !state.surgeSeen) {
    state.surgeSeen = true;
    save();
    $("console").classList.add("surge");
    lampTimer = setTimeout(resetLamp, 1300);
  }
  audio.desk(true);
  audio.paper();
  if (document.activeElement === document.body || !$("console").contains(document.activeElement))
    focusOn("console");
}
function bulletin(s) {
  if (s.endless) {
    if (s.day === 1) return t("endlessIntro");
    if (s.day > 2) return t("endlessOrder", doseLabel(doseLimit(s.day, true)));
  }
  const { antenna, insulin, bribe } = s.choices;
  if (s.day === 3 && antenna !== undefined) return t(antenna ? "antennaYes" : "antennaNo");
  if (s.day === 4 && insulin !== undefined) return t(insulin ? "insulinYes" : "insulinNo");
  if (s.day === 5 && bribe) return t("bribeYes");
  return t("radio" + s.day);
}
function drawShiftBrief(panel) {
  const brief = shiftBrief(state, panel === "report");
  $(panel + "Endless").hidden = !brief;
  const dialogId = panel === "radio" ? "radio-bulletin" : "day-report";
  const description = panel === "radio" ? "radio-text" : "report-note";
  $(dialogId).setAttribute("aria-describedby", brief ? description + " " + panel + "Endless" : description);
  if (!brief) return;
  if (panel === "report") text("reportLimitLabel", brief.label);
  text(panel + "Limit", brief.limit);
  text(panel + "BestDay", brief.bestDay);
  text(panel + "BestCorrect", brief.bestCorrect);
}
function showBulletin() {
  phase = "radio";
  $("console").inert = true;
  text("radio-date", (state.endless ? "∞ " : "") + t("dayNumber", state.day) + "  /  " + dateLabel(state.day));
  text("radio-text", bulletin(state));
  drawShiftBrief("radio");
  $("radio-bulletin").hidden = false;
  focusOn("begin-shift");
  audio.radio();
}
function showApplicant() {
  phase = "review";
  decision = null;
  $("console").classList.remove("fault");
  const index = Math.min(processed(state), PER_DAY - 1);
  const id = caseId(state, index);
  const p = displayed = applicant(state, index);
  text("applicant-name", p.name);
  text("origin", p.origin);
  $("portrait").innerHTML = portrait(id);
  text("doc-name", p.name);
  text("doc-expiry", p.expiry);
  text("doc-region", p.region);
  $("med-row").hidden = state.day === 1;
  text("doc-number", "K07 • 48 / " + (30471 + id * 137));
  $("decision-stamp").hidden = true;
  $("document").style.setProperty("--angle", (Math.random() * 3 - 1.5).toFixed(2) + "deg");
  $("document").className = "document paper slide-" + id % 2;
  $("approve").disabled = $("reject").disabled = false;
  $("status-label").parentElement.dataset.result = "waiting";
  drawApplicantText();
  drawCounters();
  if (settled(state) || finished(state)) showReport();
  else if (!state.briefed) showBulletin();
  else enterDesk();
}

function decide(approved) {
  if (dialog || !["review", "scanning"].includes(phase)) return;
  cancelTimer();
  phase = "stamping";
  const correct = inspect(state.day, displayed, state.endless).valid === approved;
  decision = { approved, correct, scanned: state.scanned };
  focusOn("console");
  $("approve").disabled = $("reject").disabled = true;
  audio.unlock();
  audio.stamp(approved, correct);
  score(state, correct, approved);
  const awards = recordProgress(state, decision.scanned && displayed.dose >= LIMIT && !approved && correct);
  if (!correct) $("console").classList.add("fault");
  // Persist the next file before animating. Reloading cannot replay a decision.
  save();
  notifyAwards(awards);
  drawCounters();
  drawApplicantText();
  const stamp = $("decision-stamp");
  stamp.className = approved ? "approved" : "rejected";
  stamp.hidden = false;
  $("status-label").parentElement.dataset.result = correct ? "good" : "bad";
  after(1600, () => settled(state) || finished(state) ? showReport() : showApplicant());
}

function showFinal() {
  phase = "final";
  const result = assessment(state);
  $("final-screen").dataset.rank = result.id;
  $("final-screen").hidden = false;
  text("rank", result.rank);
  text("rank-note", result.note);
  text("total-correct", result.correct);
  text("final-count", (result.correct + result.wrong) + " / " + (DAYS.length * PER_DAY));
  const { antenna, insulin, bribe } = state.choices;
  const notes = [];
  const exceptions = [antenna, insulin].filter(Boolean).length;
  if (exceptions) notes.push(t("exceptions", exceptions));
  if (bribe) notes.push(t("illicit") + " " + money(BRIBE, true));
  $("shift-note").hidden = notes.length === 0;
  text("choice-summary", notes.join(" · "));
  $("discipline").hidden = !bribe;
  text("total-wrong", result.wrong);
  text("total-credits", money(state.credits));
  text("total-air", state.airQuality + "%");
  text("best-streak", String(state.longest) + (state.partial ? "*" : ""));
  $("partial-note").hidden = !state.partial;
  text("accuracy", t("percent", result.percent));
  text("penalties", money(-result.wrong * PENALTY));
  text("penalty-limit", money(HIGH_PENALTY));
  text("final-ledger", t("ledger", money(state.carry), money(state.correct * AWARD - state.wrong * PENALTY, true), money(-COST)));
  focusOn("new-shift");
}

function showReport() {
  phase = "report";
  audio.desk(false);
  drawCounters();
  $("console").classList.remove("fault");
  $("console").inert = true;
  const toxic = state.airQuality <= 0;
  const failed = toxic || state.credits < 0;
  if (!state.endless && !failed && state.day === DAYS.length) return showFinal();
  $("day-report").hidden = false;
  $("day-report").classList.toggle("failed", failed);
  drawShiftBrief("report");
  text("report-title", t(toxic ? "airFail" : failed ? "reportFail" : "report"));
  text("report-subtitle", (state.endless ? "∞ " : "") + t("dayNumber", state.day) + "   /   " + dateLabel(state.day));
  text("report-correct", state.correct);
  text("report-wrong", state.wrong);
  text("report-start", money(state.carry));
  text("report-earned", money(state.correct * AWARD, true));
  text("report-lost", money(-state.wrong * PENALTY));
  $("bribe-entry").hidden = !bribeIncome(state);
  text("report-bribe", money(bribeIncome(state), true));
  text("report-cost", money(settled(state) ? -COST : 0));
  text("report-change", money(netChange(state), true));
  text("report-net", money(state.credits));
  const air = state.airQuality;
  const tomorrow = morningAir(air);
  text("report-air", air + "%");
  $("air-recovery").hidden = failed || tomorrow === air;
  text("air-forecast", $("air-recovery").hidden ? "" : air + "% → " + tomorrow + "% (+" + (tomorrow - air) + "%)");
  const note = toxic ? t("airLost") : failed ? t("overdrawn")
    : state.endless ? t(air === 100 ? "fullAir" : "endlessNext")
    : t(["tomorrow","curfew","shortage","shutdown"][state.day-1]);
  text("report-note", state.endless && failed && !toxic
    ? t("endlessResult", totals(state).correct) : note);
  text("restart-label", t(failed ? "restart" : "next"));
  focusOn("restart");
}

function startShift(next) {
  repairedSave = false;
  cancelTimer();
  resetLamp();
  audio.stop();
  audio.resume();
  audio.unlock();
  state = next;
  dialog = null;
  $("title-screen").hidden = $("final-screen").hidden = true;
  $("day-report").hidden = $("pause-dialog").hidden = $("reset-dialog").hidden = true;
  $("console").classList.remove("frozen");
  $("console").hidden = false;
  $("console").inert = false;
  soundSetting();
  save();
  drawBook();
  showApplicant();
}
function nextDay() {
  if (phase !== "report" && phase !== "final") return;
  startShift(finished(state)
    ? resetProgress(state, true) : newShift(state.day + 1, state.credits, state.sound, state));
}

function fullscreenLabel() {
  const available = Boolean(document.fullscreenEnabled && document.documentElement.requestFullscreen && document.exitFullscreen);
  const active = Boolean(document.fullscreenElement);
  $("fullscreen").disabled = !available;
  $("fullscreen").setAttribute("aria-pressed", String(active));
  text("fs-state", t(!available ? "unavailable" : active ? "on" : "off"));
}
async function toggleFullscreen() {
  $("fs-error").hidden = true;
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $("fs-error").hidden = false;
  }
  fullscreenLabel();
}
function localize() {
  document.documentElement.lang = lang;
  document.title = t("title");
  drawAwards();
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-label]").forEach(el => el.setAttribute("aria-label", t(el.dataset.label)));
  $("pause").title = t("pause");
  $("pause-lang").setAttribute("aria-label", t("switchLanguage"));
  soundSetting();
  storageNote();
  fullscreenLabel();
  if (phase === "title") drawTitle();
  else {
    drawBook();
    drawApplicantText();
    text("pause-date", t("dayNumber", state.day) + "   /   " + dateLabel(state.day));
  }
}
function toggleLanguage() {
  lang = lang === "tr" ? "en" : "tr";
  try { localStorage.setItem(LANGUAGE_KEY, lang); } catch { /* Session only. */ }
  localize();
}

function pause() {
  if (dialog || !["review", "scanning", "stamping"].includes(phase)) return;
  pausedFocus = document.activeElement;
  dialog = "pause";
  freezeTimer();
  audio.pause();
  $("console").inert = true;
  $("console").classList.add("frozen");
  $("pause-dialog").hidden = false;
  $("fs-error").hidden = true;
  fullscreenLabel();
  text("pause-date", t("dayNumber", state.day) + "   /   " + dateLabel(state.day));
  focusOn("resume");
}
function resume() {
  if (dialog !== "pause") return;
  dialog = null;
  $("pause-dialog").hidden = true;
  $("console").inert = false;
  $("console").classList.remove("frozen");
  runTimer();
  audio.resume();
  if (pausedFocus && pausedFocus !== $("pause") && $("console").contains(pausedFocus) && !pausedFocus.disabled)
    pausedFocus.focus({ preventScroll: true });
  else focusOn("console");
}
function askReset() {
  if (!state.active || (phase !== "title" && dialog !== "pause")) return;
  $("reset-dialog").querySelector("[data-i18n=resetMessage]").textContent = t(state.endless ? "resetEndless" : "resetMessage");
  dialog = "reset";
  $("title-screen").inert = true;
  $("pause-dialog").hidden = true;
  $("reset-dialog").hidden = false;
  focusOn("cancel-reset");
}
function cancelReset() {
  $("reset-dialog").hidden = true;
  if (phase === "title") {
    dialog = null;
    $("title-screen").inert = false;
    focusOn("title-reset");
  } else {
    dialog = "pause";
    $("pause-dialog").hidden = false;
    focusOn("pause-reset");
  }
}

$("title-play").onclick = () => {
  if (phase === "title" && !dialog) startShift(state.active ? state : resetProgress(state, true));
};
$("endlessButton").onclick = $("finalEndlessButton").onclick = startEndless;
$("pauseMenu").onclick = $("reportMenu").onclick = returnToMenu;
$("title-awards").onclick = $("pause-awards").onclick = openArchive;
$("archive-close").onclick = closeArchive;
$("achievements-tab").onclick = () => selectArchiveTab(false);
$("history-tab").onclick = () => selectArchiveTab(true);
$("export-save").onclick = exportSave;
$("import-save").onclick = () => {
  if (dialog !== "archive") return;
  fileRequest++;
  $("save-file").click();
};
$("save-file").onchange = readBackup;
$("cancel-restore").onclick = cancelRestore;
$("confirm-restore").onclick = () => {
  if (dialog !== "restore" || !pendingRestore) return;
  replaceProgress(pendingRestore);
  $("restore-status").hidden = false;
};
$("erase-data").onclick = () => {
  fileRequest++;
  dialog = "erase";
  $("archive-dialog").hidden = true;
  $("erase-dialog").hidden = false;
  focusOn("cancel-erase");
};
$("cancel-erase").onclick = cancelErase;
$("confirm-erase").onclick = eraseArchive;
$("begin-shift").onclick = () => { if (phase === "radio") enterDesk(); };
$("sound").onclick = $("title-sound").onclick = $("pause-sound").onclick = () => {
  state.sound = !state.sound;
  soundSetting();
  save();
  if (state.sound) audio.preview();
};
$("lang").onclick = $("title-lang").onclick = $("pause-lang").onclick = toggleLanguage;
$("pause").onclick = pause;
$("resume").onclick = resume;
$("fullscreen").onclick = toggleFullscreen;
$("scan").onclick = scan;
$("approve").onclick = () => decide(true);
$("reject").onclick = () => decide(false);
$("pause-reset").onclick = $("title-reset").onclick = askReset;
$("restart").onclick = $("new-shift").onclick = nextDay;
$("cancel-reset").onclick = cancelReset;
$("confirm-reset").onclick = () => {
  if (phase === "title") {
    dialog = null;
    $("reset-dialog").hidden = true;
    state = resetProgress(state);
    showTitle();
  } else startShift(resetProgress(state, true));
};

document.addEventListener("keydown", event => {
  if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
  const key = event.key.toLowerCase();
  if (event.repeat && ["escape", "enter", " ", "a", "r", "d", "t", "backspace", "arrowleft", "arrowright"].includes(key)) {
    event.preventDefault();
    return;
  }
  if (key === "tab") {
    const panel = {title: "title-screen", radio: "radio-bulletin", report: "day-report", reset: "reset-dialog",
      final: "final-screen", pause: "pause-dialog", archive: "archive-dialog", erase: "erase-dialog",
      restore: "restore-dialog"}[dialog || phase] || "console";
    const controls = [...$(panel).querySelectorAll("button:enabled")].filter(b => b.tabIndex >= 0 && b.getClientRects().length);
    const edge = event.shiftKey ? 0 : controls.length - 1;
    if (controls.length && (document.activeElement === controls[edge] || !controls.includes(document.activeElement))) {
      event.preventDefault();
      controls[event.shiftKey ? controls.length - 1 : 0].focus({preventScroll:true});
    }
    return;
  }
  if (key === "escape") {
    event.preventDefault();
    if (dialog === "archive") closeArchive();
    else if (dialog === "restore") cancelRestore();
    else if (dialog === "erase") cancelErase();
    else if (dialog === "reset") cancelReset();
    else if (dialog === "pause") resume();
    else pause();
    return;
  }
  if (dialog === "archive" && event.target.matches('[role="tab"]') && ["arrowleft","arrowright","home","end"].includes(key)) {
    event.preventDefault();
    selectArchiveTab(key === "end" || (key !== "home" && $("history-page").hidden));
    return;
  }
  // A focused control owns its native Enter/Space activation, even at the desk.
  const activate = key === "enter" || key === " ";
  if (dialog || phase === "title" || (activate && event.target instanceof HTMLButtonElement)) return;
  if (phase === "radio" || phase === "report" || phase === "final") {
    if (!activate) return;
    event.preventDefault();
    if (phase === "radio") enterDesk();
    else nextDay();
    return;
  }
  if (key === "t") scan();
  else if (key === "a" || key === "arrowleft" || key === "enter") decide(true);
  else if (key === "d" || key === "r" || key === "arrowright" || key === "backspace") decide(false);
  else return;
  event.preventDefault();
});

function fitGame() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 720);
  document.documentElement.style.setProperty("--scale", scale);
}
document.addEventListener("fullscreenchange", () => { fullscreenLabel(); fitGame(); });
window.addEventListener("resize", fitGame);
fitGame();
showTitle();
