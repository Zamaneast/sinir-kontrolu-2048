"use strict";

// Only the three completed shifts are playable. Dose values use tenths of mSv.
const DAYS = [
  { date: "2048-12-17", chapter: "Temel kontrol", temperature: "−18°C" },
  { date: "2048-12-18", chapter: "Bölge ve radyasyon", temperature: "−21°C" },
  { date: "2048-12-19", chapter: "Sıkıyönetim", temperature: "−24°C" }
];
const REGIONS = ["A-01", "B-02", "C-03"];
const LIMIT = 30;
const COST = 20;
const PASS = "GEÇERLİ";
const PER_DAY = 6;
const AWARD = 10;
const PENALTY = 15;

function file(name, job, line, region, expiry, dose, { seal = PASS, medical = false, origin = region } = {}) {
  return { name, job, line, region, expiry, dose, seal, medical, origin };
}
const CASES = [
  [
    file("Mira Voss", "Arıtma teknisyeni", "Sabah altıdan beri sıradayım.", "A-01", "2049-03-12", 4),
    file("Aras Demir", "Hurdacı", "Dün de geldim. Kapı kapalıydı.", "B-02", "2048-12-16", 17),
    file("Lena Koral", "Sağlık görevlisi", "Nöbeti devralmam lazım.", "C-03", "2048-12-17", 9),
    file("Bora Yalın", "Kurye", "Şu zarfı içeri verseniz yeter.", "D-04", "2049-06-01", 7),
    file("Nehir Sarp", "Tohum arşivcisi", "Bana böyle verdiler.", "A-01", "2049-01-24", 16, { seal: "GEÇERSİZ" }),
    file("Ozan Eren", "Elektrikçi", "Sigortayı yine mi attırdılar?", "B-02", "2050-02-08", 22)
  ],
  [
    file("Feride Er", "Terzi", "Tünel açıktı. Oradan kestim.", "B-02", "2049-02-02", 30),
    file("Kerem Ak", "Maden işçisi", "Ceketi çıkarayım mı?", "C-03", "2048-12-18", 29, { medical: true }),
    file("Sema Tan", "Telsizci", "Revire gittim. Kimse yoktu.", "C-03", "2049-04-14", 5),
    file("Timur Arı", "Kaynakçı", "Gözlüğü çantaya koydum.", "A-01", "2049-03-21", 12),
    file("Ada Kurt", "Hemşire", "Sedye nereden girecek?", "C-03", "2049-01-05", 4, { medical: true }),
    file("Vedat Can", "Gece bekçisi", "Bir de şu cebime tutun.", "A-01", "2048-12-31", 42)
  ],
  [
    file("Yavuz Ergin", "Tamirci", "İki aktarma yaptım. Ne oldu?", "A-01", "2049-01-11", 13, { origin: "B-02" }),
    file("İnci Soy", "Eczacı", "Kaşeyi iki kere bastılar.", "C-03", "2049-09-30", 20, { seal: "ŞÜPHELİ", medical: true }),
    file("Rıza Tunç", "Şoför", "Kamyonu rampada bıraktım.", "B-02", "2048-12-19", 28),
    file("Leyla Şen", "Aşçı", "Önlükle yıkanmış. Okunuyor mu?", "B-02", "2049-02-15", 2, { seal: "SİLİNMİŞ" }),
    file("Baran Koç", "Tren görevlisi", "Son vagonda tek ben vardım.", "A-01", "2049-05-12", 37),
    file("Selma Acar", "Doktor", "İçeride kaç yatak boş?", "C-03", "2050-04-01", 11, { medical: true })
  ]
];

const pad = value => String(value).padStart(2, "0");
const doseLabel = value => (value / 10).toFixed(1);
const dateLabel = day => DAYS[day - 1].date.slice(-2) + " ARALIK 2048";
const money = (n, plus = false) => (n < 0 ? "−" : n > 0 && plus ? "+" : "") + Math.abs(n) + " KR";

// Book text and verification use the same cutoffs. Optional scans never alter the result.
function rulesFor(day) {
  const date = DAYS[day - 1].date;
  return [
    { title: "Son geçerlilik", text: date + " veya sonrası.",
      failure: p => p.expiry < date && "Belgenin süresi dolmuş." },
    { title: "Kabul edilen bölgeler", text: REGIONS.join("  /  "),
      failure: p => !REGIONS.includes(p.region) && p.region + " bölgesinden giriş yasak." },
    { title: "Resmî mühür", text: day < 3 ? "Mühür GEÇERLİ olmalı." : "ŞÜPHELİ veya SİLİNMİŞ ise reddet.",
      fresh: day === 3, failure: p => p.seal !== PASS && "Mühür " + p.seal.toLocaleLowerCase("tr") + "." },
    ...(day > 1 ? [
      { title: "Radyasyon", text: doseLabel(LIMIT) + " mSv ve üzerini reddet.", fresh: day === 2,
        failure: p => p.dose >= LIMIT && "Radyasyon " + doseLabel(p.dose) + " mSv. Sınırın altında olmalı." },
      { title: "Tıbbi onay", text: "C-03 için onay zorunlu.", fresh: day === 2,
        failure: p => p.region === "C-03" && !p.medical && "C-03 için tıbbi onay eksik." }
    ] : []),
    ...(day === 3 ? [
      { title: "Çıkış noktası", text: "Beyan ile bölge kodu eşleşmeli.", fresh: true,
        failure: p => p.region !== p.origin && "Çıkış " + p.origin + ", belgede " + p.region + " yazıyor." }
    ] : [])
  ];
}

function inspect(day, person) {
  for (const rule of rulesFor(day)) {
    const reason = rule.failure(person);
    if (reason) return { valid: false, reason };
  }
  return { valid: true, reason: "Tüm giriş koşulları sağlanıyor." };
}

// Storing the settled counts makes both charging and restoring a report idempotent.
function newShift(day = 1, carry = 0, sound = true, previous = null) {
  return { day, carry, sound, correct: 0, wrong: 0, scanned: false, credits: carry,
    active: true, streak: previous?.streak ?? 0, longest: previous?.longest ?? 0,
    partial: previous?.partial ?? false };
}
const processed = record => record.correct + record.wrong;
const settled = record => processed(record) === PER_DAY;
const netChange = record => record.correct * AWARD - record.wrong * PENALTY - (settled(record) ? COST : 0);
const SAVE = "sinir-kontrolu-2048:shift-v3";
const PREVIOUS_SAVE = "sinir-kontrolu-2048:shift-v2";

// A wrong decision costs 15 instead of earning 10. That 25-credit gap also
// recovers the exact prior totals of v0.2 saves, which stored only the carry.
function totals(s) {
  const prior = s.day - 1;
  const missed = (prior * (PER_DAY * AWARD - COST) - s.carry) / (AWARD + PENALTY);
  const wrong = missed + s.wrong;
  const count = prior * PER_DAY + processed(s);
  return { count, wrong, correct: count - wrong };
}
const HIGH_PENALTY = 60;
const VERDICTS = {
  exemplary: { rank: "Örnek Memur", note: "Son otobüs de içeri girdi. Amir, yarınki nöbet çizelgesini sana bıraktı." },
  watch: { rank: "Şüpheli Nöbetçi", note: "Sabah sayımında iki dosya daha istediler. Artık her damganı bir nöbetçi izleyecek." },
  breach: { rank: "Sınır İhlali", note: "Kapı mühürlendi. Damganı masada bırak. İç denetim seni alt katta bekliyor." }
};
function assessment(s) {
  const { correct, wrong, count } = totals(s);
  const accuracy = count ? correct / count : 0;
  const severe = wrong * PENALTY >= HIGH_PENALTY;
  const id = severe || accuracy < .65 ? "breach" : accuracy >= .9 ? "exemplary" : "watch";
  return { ...VERDICTS[id], id, correct, wrong, severe, percent: Math.round(accuracy * 100) };
}
function score(s, correct) {
  s[correct ? "correct" : "wrong"]++;
  s.streak = correct ? s.streak + 1 : 0;
  s.longest = Math.max(s.longest, s.streak);
  s.scanned = false;
  s.credits = s.carry + netChange(s);
}
function emptySlot(sound = true) {
  return { ...newShift(1, 0, sound), active: false };
}
function loadShift() {
  try {
    const raw = localStorage.getItem(SAVE);
    const legacy = raw === null;
    const s = JSON.parse(legacy ? localStorage.getItem(PREVIOUS_SAVE) : raw);
    if (s && DAYS[s.day - 1] && [s.day, s.correct, s.wrong, s.carry, s.credits].every(Number.isSafeInteger)
        && s.correct >= 0 && s.wrong >= 0 && processed(s) <= PER_DAY
        && s.carry >= 0 && s.carry <= (s.day - 1) * (PER_DAY * AWARD - COST)
        && s.credits === s.carry + netChange(s)
        && typeof s.sound === "boolean" && typeof s.scanned === "boolean") {
      const { count, wrong, correct } = totals(s);
      if (!Number.isInteger(wrong) || (s.scanned && settled(s))) return emptySlot(s.sound);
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
  } catch { /* Unsupported storage or an interrupted write. */ }
  return emptySlot();
}
function save() {
  try {
    localStorage.setItem(SAVE, JSON.stringify(state));
    $("storage-warning").hidden = true;
    $("menu-warning").hidden = true;
  } catch {
    $("storage-warning").hidden = false;
    $("menu-warning").hidden = false;
  }
}

// Short mono effects are synthesized once on demand. No files or timer callbacks.
function createFoley() {
  const rate = 24000;
  const tau = 2 * Math.PI;
  const noise = () => 2 * Math.random() - 1;
  const cache = new Map();
  const playing = new Set();
  let enabled = false;
  let context = null;

  function unlock() {
    if (!enabled) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      if (!context || context.state === "closed") {
        context = new Audio();
        cache.clear();
      }
      if (context.state !== "running") context.resume().catch(() => {});
    } catch { /* The desk also works without audio hardware. */ }
  }

  function stop() {
    for (const source of playing) {
      try {
        source.onended = null;
        source.disconnect();
        source.stop();
      } catch { /* Already silent. */ }
    }
    playing.clear();
  }

  function play(key, duration, render) {
    if (!enabled || !context || context.state === "closed") return;
    try {
      if (!cache.has(key)) {
        const buffer = context.createBuffer(1, Math.round(duration * rate), rate);
        const samples = buffer.getChannelData(0);
        function layer(start, length, sample) {
          const offset = Math.round(start * rate);
          const size = Math.min(samples.length - offset, Math.round(length * rate));
          for (let i = 0; i < size; i++) {
            // Very short ramps prevent clicks at cut edges.
            samples[offset + i] += sample(i / rate, i / size) * Math.min(1, i / 8, (size - 1 - i) / 32);
          }
        }
        render(layer);
        cache.set(key, buffer);
      }
      const source = context.createBufferSource();
      source.buffer = cache.get(key);
      source.onended = () => playing.delete(source);
      source.connect(context.destination);
      source.start();
      playing.add(source);
    } catch { /* An unavailable output must not interrupt a decision. */ }
  }

  function paper() {
    play("paper", .34, layer => {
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
    });
  }

  function scan(danger) {
    // Bake the entire pulse train into one buffer, including the gaps.
    play(danger ? "hot" : "cold", .68, layer => {
      const pulses = danger ? 22 : 6;
      for (let i = 0; i < pulses; i++) {
        const start = .007 + (i + .27 * noise()) * .65 / pulses;
        const pitch = 2160 + 420 * noise();
        const volume = .116 + .032 * noise();
        layer(Math.max(0, start), .012, t => volume * Math.exp(-460 * t)
          * (.64 * Math.sin(tau * pitch * t) + .52 * noise()));
      }
    });
  }

  function stamp(approved, correct) {
    stop();
    play((approved ? "in" : "out") + (correct ? "+" : "-"), .395, layer => {
      const base = approved ? 93 : 80;
      // Rubber face, desk resonance, and the metal stop on the return stroke.
      layer(0, .034, t => .155 * noise() * Math.exp(-125 * t));
      layer(.003, .166, t => Math.exp(-31 * t) * (
        .24 * Math.sin(tau * (base * t + .32 * (1 - Math.exp(-125 * t))))
        + .081 * Math.sin(tau * 214 * t) + .044 * Math.sin(tau * 367 * t)));
      layer(.086, .064, t => Math.exp(-90 * t) * (.064 * noise() + .058 * Math.sin(tau * 927 * t)));
      const pitch = correct ? 493 : 252;
      layer(.241, .148, t => {
        const angle = tau * (pitch + (correct ? 180 : -300) * t) * t;
        const envelope = (1 - Math.exp(-260 * t)) * Math.exp(-27 * t);
        return .059 * envelope * (Math.sin(angle) + .25 * Math.sin(angle * (correct ? 1.5 : 1.08)));
      });
    });
  }

  return {
    enable(value) {
      enabled = Boolean(value);
      if (!enabled) stop();
    },
    unlock, paper, scan, stamp, stop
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
    [.98,1.02,2,3,4,0,'visor','glasses'], [1,1,-4,0,3,4,'bun','scar']
  ][id];
  const ink='#171e1e', dark='#303936', brass='#c89a59', thread='#d9c69b', brick='#8e4836';
  const [skin,lit,warm,shade,deep]=[
    ['#c78b66','#f1c492','#ab634a','#805044','#4e3733'],
    ['#aa7054','#dfaa76','#914c39','#6c3f35','#422e2d'],
    ['#d5a37d','#f4cf9c','#b86f59','#91594a','#573c37'],
    ['#935e45','#c88859','#824732','#62382d','#382727']
  ][tone];
  const [coat,edge]=[['#345150','#64847a'],['#555038','#88815a'],['#6e4033','#a46446'],['#736f5a','#aba482'],['#37424d','#647987']][fabric];
  const [hair,sheen]=[['#2c2927','#624739'],['#443127','#8d5638'],['#69442f','#b8854e'],['#3c3b33','#777361'],['#7d7967','#c7b693']][locks];
  const woman=[0,2,4,6,8,10,13,15,17].includes(id);
  const old=[6,11,14,17].includes(id);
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
    const angle=[-2,4,9,-6,0,-3,8,1,6,-4,-2,8,4,1,4,-7,-1,5][id];
    return group(`translate(${id%4-2} ${(right?1:0)+(id%3)-1}) rotate(${angle} 140 96)`,
      p(right?shade:warm,'M122 87L135 81 154 88 155 98 148 103 128 101 124 96Z')+
      p(deep,'M122 94L132 89 144 89 151 94 148 100 135 102Z')+
      p(right?'#c1aa87':'#f3d3a4','M126 95Q136 88 148 96L145 98 135 99Z')+
      oval(137+t*(id%3-1),95,4.3,4.2,iris,ink,.9)+oval(137+t*(id%3-1),95,2.5,3,ink)+
      oval(137+t*(id%3-1)-t,93.8,1.05,1.05,'#fff3d2')+
      p(ink,'M122 92L128 92Q139 86 149 96Q137 90 127 96Z')+
      l(deep,'M128 100L134 102 145 101M127 104L136 106 142 104',1)+
      l(right?skin:lit,'M132 100L141 100M127 108L136 109',1)+
      group(`translate(0 ${id%4===1 && right?-3:0}) rotate(${[2,6,8,10,13,17].includes(id)?-15:0} 136 84)`,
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
      case 'radio': return l(ink,'M103 98Q91 11 163 13Q225 13 219 94M219 93L235 14',5)+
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
  const scarf=[3,5,7,11,13,16].includes(id)?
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
  const head=group(`translate(162 102) rotate(${tilt}) scale(${sx} ${sy}) translate(-162 -102)`,back+face+
    (mane?bangs:crop)+features()+headwear());
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 324 242" preserveAspectRatio="xMidYMax meet" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${jacket+head+scarf+uniform}</svg>`;
}

const $ = id => document.getElementById(id);
let state = loadShift();
let phase;
let scanTimer;
let advanceTimer;
let resetFromTitle = false;
const focusOn = id => $(id).focus({ preventScroll: true });
const current = () => CASES[state.day - 1][Math.min(processed(state), PER_DAY - 1)];
const text = (id, value) => { $(id).textContent = value; };

function drawBook() {
  const { day } = state;
  const label = pad(day);
  text("day", label);
  text("station-date", dateLabel(day));
  text("temp", DAYS[day - 1].temperature);
  text("revision", "07-" + label);
  text("chapter-day", day + ". GÜN");
  text("chapter-name", DAYS[day - 1].chapter);
  $("rules").innerHTML = rulesFor(day).map((rule, i) =>
    '<li><span>' + pad(i + 1) + '</span><div><h3>' + rule.title +
    (rule.fresh ? '<mark>YENİ</mark>' : '') + '</h3><p>' + rule.text + '</p></div></li>'
  ).join("");
  $("rules").className = "day-" + day;
}

function drawCounters() {
  // Show the final decision's reward first. Itemize the expense when the report opens.
  text("credits", state.credits + (phase === "stamping" && settled(state) ? COST : 0));
  text("correct", state.correct);
  text("wrong", state.wrong);
  text("remaining", PER_DAY - processed(state));
}
function soundSetting() {
  audio.enable(state.sound);
  for (const id of ["sound", "title-sound"]) $(id).setAttribute("aria-pressed", String(state.sound));
  for (const id of ["sound-label", "menu-sound-label"]) text(id, state.sound ? "SES: AÇIK" : "SES: KAPALI");
}

function showTitle() {
  phase = "title";
  $("title-screen").hidden = false;
  $("title-screen").inert = false;
  $("console").hidden = true;
  $("reset-dialog").hidden = true;
  $("title-reset").disabled = !state.active;
  text("play-label", state.active ? "DEVAM ET" : "BAŞLA");
  const destination = !settled(state) ? "BAŞVURU " + pad(processed(state)+1) + " / 06"
    : state.credits < 0 ? "İFLAS" : state.day === DAYS.length ? "DEĞERLENDİRME" : "GÜN SONU";
  text("checkpoint", state.active ? "GÜN " + pad(state.day) + "  /  " + destination + "  /  " + money(state.credits) : "");
  soundSetting();
  save();
  focusOn("title-play");
}

function meter(person) {
  const showing = state.scanned;
  const hot = showing && person.dose >= LIMIT;
  $("meter").className = "display" + (hot ? " danger" : "");
  text("dose", showing ? doseLabel(person.dose) : "---");
  text("warning", showing ? (hot ? "YÜKSEK DOZ" : "GÜVENLİ") : "BEKLEMEDE");
  $("meter").style.setProperty("--reading", showing ? Math.min(100, person.dose * 2) + "%" : "0%");
  $("scan").disabled = showing || phase !== "review";
}

function scan() {
  if (phase !== "review" || state.scanned) return;
  const person = current();
  phase = "scanning";
  $("scan").disabled = true;
  $("meter").classList.add("scanning");
  text("warning", "TARANIYOR");
  scanTimer = setTimeout(() => {
    state.scanned = true;
    phase = "review";
    meter(person);
    save();
  }, 680);
  // Start the clock before audio initialization on devices with a slow first unlock.
  audio.unlock();
  audio.scan(person.dose >= LIMIT);
}

function showApplicant() {
  phase = "review";
  $("console").classList.remove("fault");
  const p = current();
  const id = (state.day - 1) * PER_DAY + Math.min(processed(state), PER_DAY - 1);
  text("applicant-name", p.name);
  text("applicant-role", p.job);
  text("origin", p.origin);
  text("dialogue", "“" + p.line + "”");
  $("portrait").innerHTML = portrait(id);
  text("doc-name", p.name);
  text("doc-expiry", p.expiry);
  text("doc-region", p.region);
  text("doc-seal", p.seal);
  $("med-row").hidden = state.day === 1;
  text("medical", p.medical ? "VAR" : "YOK");
  text("doc-number", "K07 • 48 / " + (30471 + id * 137));
  $("decision-stamp").hidden = true;
  $("document").style.setProperty("--angle", (Math.random() * 3 - 1.5).toFixed(2) + "deg");
  $("document").className = "document paper slide-" + id % 2;
  $("approve").disabled = $("reject").disabled = $("reset").disabled = false;
  $("status-label").parentElement.dataset.result = "waiting";
  text("status-label", "BAŞVURU " + pad(id % PER_DAY + 1) + " / 06");
  text("feedback", ["Belgeyi kontrol et. Tek ihlal varsa reddet.",
    "Dozu kontrol et. C-03 için tıbbi onay ara.",
    "Beyan edilen çıkış noktasını bölge koduyla karşılaştır."][state.day - 1]);
  meter(p);
  drawCounters();
  if (!settled(state)) {
    audio.paper();
    if (document.activeElement === document.body) focusOn("console");
  }
}

function decide(approved) {
  if (phase !== "review" && phase !== "scanning") return;
  const p = current();
  clearTimeout(scanTimer);
  phase = "stamping";
  const result = inspect(state.day, p);
  const correct = result.valid === approved;
  $("approve").disabled = $("reject").disabled = $("reset").disabled = true;
  meter(p);
  audio.unlock();
  audio.stamp(approved, correct);
  score(state, correct);
  if (!correct) $("console").classList.add("fault");
  // Persist the next file before animating. Reloading during the stamp cannot replay it.
  save();
  drawCounters();
  const stamp = $("decision-stamp");
  stamp.textContent = approved ? "ONAYLANDI" : "REDDEDİLDİ";
  stamp.className = approved ? "approved" : "rejected";
  stamp.hidden = false;
  $("status-label").parentElement.dataset.result = correct ? "good" : "bad";
  text("status-label", correct ? "DOĞRU   +10 KR" : "HATALI   −15 KR");
  text("feedback", result.reason);
  advanceTimer = setTimeout(() => settled(state) ? showReport() : showApplicant(), 1600);
}

function showFinal() {
  phase = "final";
  const result = assessment(state);
  $("final-screen").dataset.rank = result.id;
  $("final-screen").hidden = false;
  text("rank", result.rank);
  text("rank-note", result.note);
  text("total-correct", result.correct);
  text("total-wrong", result.wrong);
  text("total-credits", money(state.credits));
  text("best-streak", String(state.longest) + (state.partial ? "*" : ""));
  $("partial-note").hidden = !state.partial;
  text("accuracy", "%" + result.percent);
  text("penalties", money(-result.wrong * PENALTY));
  text("penalty-limit", money(HIGH_PENALTY));
  text("final-ledger", "3. gün   /   Devir " + money(state.carry) + "   /   Kararlar " +
    money(state.correct * AWARD - state.wrong * PENALTY, true) + "   /   Gider " + money(-COST));
  focusOn("new-shift");
}

function showReport() {
  phase = "report";
  drawCounters();
  $("console").classList.remove("fault");
  $("console").inert = true;
  const failed = state.credits < 0;
  if (!failed && state.day === DAYS.length) return showFinal();
  $("day-report").hidden = false;
  $("day-report").classList.toggle("failed", failed);
  text("report-title", failed ? "Vardiya Sonlandırıldı (İflas)" : "Gün Sonu Raporu");
  text("report-subtitle", state.day + ". GÜN   /   " + dateLabel(state.day));
  text("report-correct", state.correct);
  text("report-wrong", state.wrong);
  text("report-start", money(state.carry));
  text("report-earned", money(state.correct * AWARD, true));
  text("report-lost", money(-state.wrong * PENALTY));
  text("report-cost", money(-COST));
  text("report-change", money(netChange(state), true));
  text("report-net", money(state.credits));
  text("report-note", failed ? "Kasa açık verdi. Nöbeti devret."
    : state.day === 1 ? "Sabah radyasyon kontrolü başlıyor. Yeni genelgeyi oku."
    : "Sıkıyönetim ilan edildi. Yarın çıkış beyanlarını da denetle.");
  text("restart-label", failed ? "YENİ VARDİYA BAŞLAT" : "YENİ GÜNE BAŞLA");
  focusOn("restart");
}

function startShift(next) {
  clearTimeout(scanTimer);
  clearTimeout(advanceTimer);
  audio.stop();
  state = next;
  $("title-screen").hidden = $("final-screen").hidden = true;
  $("day-report").hidden = $("reset-dialog").hidden = true;
  $("console").hidden = false;
  $("console").inert = false;
  soundSetting();
  save();
  drawBook();
  showApplicant();
  if (settled(state)) showReport();
  else focusOn("console");
}
function nextDay() {
  if (phase !== "report" && phase !== "final") return;
  audio.unlock();
  startShift(state.credits < 0 || state.day === DAYS.length
    ? newShift(1, 0, state.sound) : newShift(state.day + 1, state.credits, state.sound, state));
}

function askReset() {
  if (!state.active || !["review", "scanning", "title"].includes(phase)) return;
  resetFromTitle = phase === "title";
  clearTimeout(scanTimer);
  audio.stop();
  phase = "reset";
  if (!resetFromTitle) meter(current());
  $("title-screen").inert = true;
  $("console").inert = true;
  $("reset-dialog").hidden = false;
  $("cancel-reset").focus({ preventScroll: true });
}
function cancelReset() {
  $("reset-dialog").hidden = true;
  if (resetFromTitle) {
    phase = "title";
    $("title-screen").inert = false;
    focusOn("title-reset");
    return;
  }
  $("console").inert = false;
  phase = "review";
  meter(current());
  $("reset").focus({ preventScroll: true });
}

$("title-play").onclick = () => {
  if (phase !== "title") return;
  audio.unlock();
  startShift(state.active ? state : newShift(1, 0, state.sound));
};
$("sound").onclick = $("title-sound").onclick = () => {
  state.sound = !state.sound;
  soundSetting();
  save();
  if (state.sound) {
    audio.unlock();
    audio.paper();
  }
};
$("scan").onclick = scan;
$("approve").onclick = () => decide(true);
$("reject").onclick = () => decide(false);
$("reset").onclick = $("title-reset").onclick = askReset;
$("restart").onclick = $("new-shift").onclick = nextDay;
$("cancel-reset").onclick = cancelReset;
$("confirm-reset").onclick = () => {
  if (resetFromTitle) {
    state = emptySlot(state.sound);
    showTitle();
    return;
  }
  audio.unlock();
  startShift(newShift(1, 0, state.sound));
};

document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
  const key = event.key.toLowerCase();
  if (event.repeat && ["enter", " ", "a", "r", "d", "t", "arrowleft", "arrowright"].includes(key)) {
    event.preventDefault();
    return;
  }
  if (key === "tab" && phase !== "stamping") {
    const panel = {title: "title-screen", report: "day-report", reset: "reset-dialog", final: "final-screen"}[phase] || "console";
    const controls = [...$(panel).querySelectorAll("button:enabled")];
    const edge = event.shiftKey ? 0 : controls.length - 1;
    if (controls.length && (document.activeElement === controls[edge] || !controls.includes(document.activeElement))) {
      event.preventDefault();
      controls[event.shiftKey ? controls.length - 1 : 0].focus({preventScroll:true});
    }
    return;
  }
  if (phase === "title") return;
  if (phase === "reset") {
    if (key === "escape") cancelReset();
    return;
  }
  if (phase === "report" || phase === "final") {
    if (key === "enter") {
      event.preventDefault();
      nextDay();
    }
    return;
  }
  if (key === "t") scan();
  else if (key === "a" || key === "arrowleft") decide(true);
  else if (key === "d" || key === "r" || key === "arrowright") decide(false);
  else return;
  event.preventDefault();
});

function fitGame() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 720);
  document.documentElement.style.setProperty("--scale", scale);
}
window.addEventListener("resize", fitGame);
fitGame();
showTitle();
