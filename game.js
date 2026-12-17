"use strict";

// All dates are ISO calendar dates: lexical comparison includes the exact cutoff.
const RULES = Object.freeze({ minExpiry: "2048-12-17", regions: ["A-01", "B-02", "C-03"], seal: "GEÇERLİ" });
const APPLICANTS = Object.freeze([
  { name: "Mira Voss", role: "ARITMA TEKNİSYENİ / KUZEY HATTI", line: "Su filtrelerini onarabilirim. İçeride bana ihtiyaç var.", region: "A-01", expiry: "2049-03-12", seal: "GEÇERLİ", face: "#9f9176", coat: "#4a6058", hair: "#353c34", style: 0 },
  { name: "Aras Demir", role: "HURDA TOPLAYICISI / ESKİ YERLEŞİM", line: "Yollar kapalıydı. Bir gün için beni geri göndermeyin.", region: "B-02", expiry: "2048-12-16", seal: "GEÇERLİ", face: "#ad9576", coat: "#696250", hair: "#494638", style: 1 },
  { name: "Lena Koral", role: "SAĞLIK GÖREVLİSİ / DOĞU İSTASYONU", line: "Çantamdaki ilaçlar donmadan geçmem gerekiyor.", region: "C-03", expiry: "2048-12-17", seal: "GEÇERLİ", face: "#b6a18c", coat: "#777962", hair: "#484139", style: 2 },
  { name: "Bora Yalın", role: "KURYE / GÜNEY KORİDORU", line: "Bu kodla daha önce geçtim. Kurallar yine mi değişti?", region: "D-04", expiry: "2049-06-01", seal: "GEÇERLİ", face: "#92836c", coat: "#62524a", hair: "#292f29", style: 3 },
  { name: "Nehir Sarp", role: "TOHUM ARŞİVCİSİ / BATI SERALARI", line: "Mühür yolda silinmiş olabilir. Tohumlar hâlâ sağlam.", region: "A-01", expiry: "2049-01-24", seal: "GEÇERSİZ", face: "#a7977e", coat: "#586653", hair: "#565044", style: 4 },
  { name: "Ozan Eren", role: "ELEKTRİKÇİ / KUZEY HATTI", line: "Dışarıdaki ışıklar söndü. Umarım burada hâlâ yanıyordur.", region: "B-02", expiry: "2050-02-08", seal: "GEÇERLİ", face: "#ab9a7d", coat: "#52616a", hair: "#3c3d32", style: 5 }
]);

const $ = (id) => document.getElementById(id);
const state = { day: 1, index: 0, correct: 0, wrong: 0, credits: 0, phase: "review", timer: null };
const NEXT_DELAY = 1600;

function validateDocument(person) {
  if (person.expiry < RULES.minExpiry) return { valid: false, reason: "Belgenin süresi dolmuş; en erken 2048-12-17 olmalı." };
  if (!RULES.regions.includes(person.region)) return { valid: false, reason: `${person.region} bölgesi yetkili bölgeler arasında değil.` };
  if (person.seal !== RULES.seal) return { valid: false, reason: "Resmî mühür geçersiz; mühür GEÇERLİ olmalı." };
  return { valid: true, reason: "Tarih, bölge ve mühür tüm kabul kurallarına uygun." };
}

// Original low-detail SVG portraits; no external assets, font or network requests.
function portrait(person) {
  const variant = person.style;
  const hat = variant === 1 || variant === 5;
  const longHair = variant === 0 || variant === 2 || variant === 4;
  return `<svg viewBox="0 0 270 240" xmlns="http://www.w3.org/2000/svg">
    <path d="M51 240L62 196 105 174H165L207 196 222 240Z" fill="${person.coat}"/>
    <path d="M105 172L116 160H155L165 176 146 205H125Z" fill="${person.face}"/>
    ${longHair ? `<path d="M88 113Q79 45 135 42Q193 43 185 126L195 184 162 181 102 182 77 186Z" fill="${person.hair}"/>` : ""}
    <path d="M94 93Q94 47 137 49Q180 51 179 97L174 141 154 168 131 176 109 159 98 137Z" fill="${person.face}"/>
    <path d="M137 60L157 66 171 100 165 139 149 162 132 169 154 168 174 141 179 97 167 64Z" fill="#3e42342e"/>
    <path d="M91 103L91 80Q91 43 137 40Q183 41 182 88L176 108 168 77 139 67 111 80 101 108Z" fill="${person.hair}"/>
    ${hat ? `<path d="M86 79L96 48 164 43 184 71 184 88 86 91Z" fill="${variant === 1 ? "#626b56" : "#454f48"}"/><path d="M85 82L187 76 189 88 84 95Z" fill="#303c33"/><path d="M123 50L124 78M147 48L149 77" stroke="#a0a18444" stroke-width="2"/>` : ""}
    <path d="M107 111L122 108M149 109L163 112" stroke="#4d5040" stroke-width="3"/>
    <path d="M113 117H119M151 117H157" stroke="#29392f" stroke-width="3"/>
    <path d="M136 115L130 135 140 137" fill="none" stroke="#736e55" stroke-width="2"/>
    <path d="M123 148Q138 ${variant === 2 ? 153 : 146} 149 147" fill="none" stroke="#615c49" stroke-width="2"/>
    ${variant === 1 || variant === 3 ? '<path d="M107 141L117 153 135 164 154 155 168 140 161 160 138 173 115 161Z" fill="#4b4c3d" opacity=".75"/>' : ""}
    ${variant === 4 ? '<path d="M155 88L149 103" stroke="#7b6c57" stroke-width="2"/>' : ""}
    <path d="M61 197L106 178 126 215 109 240H53M165 178L147 215 166 240H219L207 197Z" fill="#111d1722"/>
    <path d="M103 179L90 194 117 214 104 226M167 179L179 194 153 214 166 226" fill="none" stroke="#b0b29944" stroke-width="2"/>
    <path d="M132 210V240" stroke="#182b2488" stroke-width="3"/><path d="M76 224H98" stroke="#c2bda366" stroke-width="2"/>
  </svg>`;
}

function updateCounters() {
  $("day").textContent = String(state.day).padStart(2, "0");
  $("credits").textContent = state.credits;
  $("correct").textContent = state.correct;
  $("wrong").textContent = state.wrong;
  $("remaining").textContent = APPLICANTS.length - state.correct - state.wrong;
}

function renderApplicant() {
  const person = APPLICANTS[state.index];
  state.phase = "review";
  $("applicant-name").textContent = person.name;
  $("applicant-role").textContent = person.role;
  $("dialogue").textContent = `“${person.line}”`;
  $("portrait").innerHTML = portrait(person);
  $("queue-number").textContent = `${String(state.index + 1).padStart(2, "0")}—06`;
  $("doc-name").textContent = person.name;
  $("doc-region").textContent = person.region;
  $("doc-expiry").textContent = person.expiry;
  $("doc-seal").textContent = person.seal;
  $("doc-number").textContent = `SB / 2048 / ${String(state.index + 731).padStart(6, "0")}`;
  $("decision-stamp").hidden = true;
  $("approve").disabled = false;
  $("reject").disabled = false;
  $("status-label").textContent = "KARAR BEKLENİYOR";
  $("feedback").textContent = "Belgeyi inceleyin. Kurallara göre karar verin.";
  $("feedback").parentElement.className = "decision-status";
  updateCounters();
}

function decide(approved) {
  if (state.phase !== "review") return;
  state.phase = "stamping"; // Lock before scoring: rapid clicks/keys cannot count twice.
  const result = validateDocument(APPLICANTS[state.index]);
  const isCorrect = approved === result.valid;
  state[isCorrect ? "correct" : "wrong"] += 1;
  state.credits += isCorrect ? 10 : -15;
  $("approve").disabled = true;
  $("reject").disabled = true;
  const stamp = $("decision-stamp");
  stamp.textContent = approved ? "ONAYLANDI" : "REDDEDİLDİ";
  stamp.className = `decision-stamp ${approved ? "approved" : "rejected"}`;
  stamp.hidden = false;
  $("status-label").textContent = isCorrect ? "DOĞRU KARAR / +10 KR" : "HATALI KARAR / −15 KR";
  $("feedback").textContent = result.reason;
  $("feedback").parentElement.className = `decision-status ${isCorrect ? "good" : "bad"}`;
  updateCounters();
  state.timer = window.setTimeout(() => {
    state.timer = null;
    state.index += 1;
    if (state.index === APPLICANTS.length) showReport();
    else renderApplicant();
  }, NEXT_DELAY);
}

function showReport() {
  state.phase = "report";
  $("report-subtitle").textContent = `${String(state.day).padStart(2, "0")}. VARDİYA TAMAMLANDI / 6 BAŞVURU İŞLENDİ`;
  $("report-correct").textContent = state.correct;
  $("report-wrong").textContent = state.wrong;
  $("report-earned").textContent = `+${state.correct * 10} KR`;
  $("report-lost").textContent = `−${state.wrong * 15} KR`;
  $("report-net").textContent = `${state.credits > 0 ? "+" : ""}${state.credits} KR`;
  $("day-report").hidden = false;
  // Remove the underlying desk from keyboard and assistive-technology navigation.
  for (const element of document.querySelectorAll(".bunker > :not(#day-report)")) element.inert = true;
  $("restart").focus();
}

function restartDay() {
  window.clearTimeout(state.timer);
  Object.assign(state, { day: state.day + 1, index: 0, correct: 0, wrong: 0, credits: 0, timer: null });
  $("day-report").hidden = true;
  for (const element of document.querySelectorAll(".bunker > :not(#day-report)")) element.inert = false;
  renderApplicant();
  $("approve").focus();
}

function fitGame() {
  // Keep the complete 1280 × 720 desk visible at every window size.
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720, 1.5);
  document.documentElement.style.setProperty("--game-scale", scale);
}

$("approve").addEventListener("click", () => decide(true));
$("reject").addEventListener("click", () => decide(false));
$("restart").addEventListener("click", restartDay);
document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
  const key = event.key.toLowerCase();
  if (state.phase === "review" && (key === "a" || key === "r")) {
    event.preventDefault();
    decide(key === "a");
  }
});
window.addEventListener("resize", fitGame);
fitGame();
renderApplicant();
