"use strict";
// Read-only release checks. Run from any directory with Node.js 24.
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { checkPng, checkJpeg } = require("./check-image.cjs");
const { checkDistribution, comparisonOrder } = require("./distribution-check.cjs");
const { version: releaseVersion, manifestFile, awardIds, buildManifest } = require("./build-release-bundle.cjs");

const root = path.resolve(__dirname, "..");
const workflow = ".github/workflows/build-windows.yml";
const trailerWorkflow = ".github/workflows/record-trailer.yml";
const trailerGuide = "steam_store/trailer/README.md";
const checklist = "steam_store/LAUNCH_CHECKLIST.md";
const achievements = "steam_store/ACHIEVEMENTS.json";
const changelog = "CHANGELOG.md";
const publishSteps = "steam_store/PUBLISH_STEPS.md";
const publisher = ".github/workflows/publish-release.yml";
const releaseNotes = ".github/release-notes.md";
const pressKit = "steam_store/PRESS_KIT.md";
const listing = "steam_store/STEAM_LISTING.md";
const support = "steam_store/SUPPORT_FAQ.md";
const provenance = "audio/LICENSES.md";
const comparison = "steam_store/Ses-Karsilastirmasi.mp3";
const distributionTests = "node scripts/distribution-check.test.cjs";
const versionedDocs = [
  pressKit, listing, "steam_store/COMPLIANCE_NOTES.md",
  "steam_store/steampipe/README.md", "steam_store/steampipe/app_build.vdf", releaseNotes
];
const required = [
  "index.html", "style.css", "game.js", "README.md", workflow, checklist,
  support, provenance, comparison, "scripts/shift.test.cjs", "audio/README.md", "scripts/distribution-check.cjs", "scripts/distribution-check.test.cjs",
  changelog, publishSteps, manifestFile, "scripts/build-release-bundle.cjs",
  trailerWorkflow, trailerGuide, "steam_store/record_trailer.cjs",
  "audio/manifest.js", "audio/prepare.cjs", "desktop/icon.ico", "desktop/icon.svg",
  ...versionedDocs, publisher, achievements, "steam_store/steampipe/depot_build_win64.vdf"
];

function read(file) {
  const full = path.join(root, file);
  const stat = fs.lstatSync(full, { throwIfNoEntry: false });
  assert(stat?.isFile() && stat.size, file + " yok veya boş");
  return fs.readFileSync(full);
}
const text = file => read(file).toString("utf8").replaceAll("\r\n", "\n");

function checkVersion() {
  const html = text("index.html");
  const version = html.match(/<small class="build">v(\d+\.\d+\.\d+)<\/small>/)?.[1];
  assert.equal(version, releaseVersion, "index.html sürümü v" + releaseVersion + " olmalı");
  const tag = "v" + version;
  const artifact = "Border-Control-2048-" + version + "-Windows-x64";
  const { GITHUB_REF_TYPE, GITHUB_REF_NAME, GITHUB_REF } = process.env;
  const gitTag = GITHUB_REF_TYPE === "tag" ? GITHUB_REF_NAME : GITHUB_REF?.match(/^refs\/tags\/(.+)$/)?.[1];
  if (gitTag) assert(gitTag === tag, "Git etiketi " + gitTag + " ile " + tag + " uyuşmuyor");
  for (const url of ["style.css", "audio/manifest.js", "game.js"]) {
    assert(html.includes('"' + url + '?v=' + version + '"'), "index.html içinde " + url + " sürümü " + version + " olmalı");
  }
  // CHANGELOG can include previous releases below the current entry.
  for (const file of [changelog, publishSteps, support, "audio/README.md", provenance]) {
    const firstVersion = text(file).match(/\bv?(\d+\.\d+\.\d+)\b/)?.[1];
    assert.equal(firstVersion, version, file + " içinde ilk sürüm " + tag + " olmalı");
  }
  const history = text(changelog);
  const headings = [tag, "v1.2.1", "v1.2.0", "v1.1.1", "v1.1.0", "v1.0.2", "v1.0.1", "v1.0.0"].map(v => history.indexOf("## " + v + " "));
  assert(headings.every((n, i) => n >= 0 && (!i || n > headings[i - 1])) &&
    history.includes(support) && history.includes(pressKit),
    "CHANGELOG.md içinde güncel ve önceki sürümler, destek ve basın kiti bulunmalı");
  const current = history.slice(headings[0], headings[1]);
  assert(current.includes("**TR**") && current.includes("**EN**"), "Güncel sürüm notları TR ve EN içermeli");
  for (let minor = 1; minor <= 9; minor++) {
    assert(history.includes("| v0." + minor + ".0 |"), "CHANGELOG.md eski sürüm özeti eksik");
  }
  // The comparison clip carries two historical version labels. Allow only that
  // exact sentence in the two release guides. Check all links and build IDs.
  const currentText = file => [publishSteps, checklist].includes(file)
    ? text(file).replace(comparisonOrder, "") : text(file);
  for (const file of [...versionedDocs, publishSteps, "steam_store/record_trailer.cjs"]) {
    const versions = currentText(file).match(/\bv\d+\.\d+\.\d+\b/g);
    assert(versions?.every(v => v === tag), file + " sürümü " + tag + " olmalı");
  }
  const pipeline = text(publisher);
  assert(pipeline.includes("tags: ['v*']") && pipeline.includes("if: github.ref == 'refs/tags/" + tag + "'") &&
    pipeline.includes("needs: [windows, trailer]") && pipeline.includes("-n " + artifact + " ") &&
    pipeline.includes("unzip -t " + artifact + ".zip") &&
    pipeline.includes('--title "Border Control 2048 · ' + tag + '" --notes-file ' + releaseNotes) &&
    pipeline.includes("dist/" + artifact + ".zip") && pipeline.includes("dist/Border-Control-2048-" + version + "-1080p.mp4"),
    "Yayın iş akışının etiketi veya paket adı hatalı");
  for (const file of ["README.md", checklist, trailerGuide]) {
    const doc = currentText(file);
    const archive = file === trailerGuide ? "Border-Control-2048-Trailer-1080p" : artifact;
    assert(doc.includes("**" + tag) && doc.includes(archive) &&
      doc.match(/\bv\d+\.\d+\.\d+\b/g)?.every(item => item === tag),
      file + " içinde " + tag + " ve " + archive + " olmalı");
  }
  const win = text(workflow);
  const pattern = "^" + version.replaceAll(".", "\\.") + "(?:\\.\\d+)?$";
  for (const field of ['"version": "' + version + '"', 'app.getVersion() !== "' + version + '"',
    '"productName": "Border Control 2048"', '--win portable --x64', "path: desktop/dist/Border Control 2048.exe",
    "name: " + artifact, "ProductVersion -notmatch '" + pattern + "'", "FileVersion -notmatch '" + pattern + "'"]) {
    assert(win.includes(field), workflow + " sürüm alanı eksik veya hatalı — " + field);
  }
  for (const file of [workflow, trailerWorkflow, publisher]) {
    const job = text(file);
    const shift = job.indexOf("node scripts/shift.test.cjs");
    assert(shift >= 0 && shift < job.indexOf("node scripts/release-check.cjs"),
      file + " içinde vardiya testi yayın denetiminden önce çalışmalı");
  }
  for (const [file, command] of [[workflow, "node audio/prepare.cjs"], [trailerWorkflow, "node steam_store/record_trailer.cjs"]]) {
    const job = text(file);
    const gate = job.indexOf("run: node scripts/release-check.cjs");
    const tests = job.indexOf("run: " + distributionTests);
    assert(tests >= 0 && tests < job.indexOf(command), file + " içinde dağıtım testleri eksik");
    assert(gate >= 0 && gate < job.indexOf(command), file + " içinde yayın denetimi " + command + " öncesinde çalışmalı");
  }
  assert(text(trailerWorkflow).includes("TRAILER_VERSION: '" + tag + "'"),
    trailerWorkflow + " içindeki fragman sürümü " + tag + " olmalı");
  return tag;
}

function checkSupport(tag) {
  const faq = text(support);
  for (const doc of [pressKit, listing]) {
    assert(text(doc).includes("](SUPPORT_FAQ.md)"), doc + " destek sayfasına bağlanmalı");
  }
  const base = "https://github.com/Zamaneast/sinir-kontrolu-2048";
  for (const part of ["## Türkçe", "## English", "prefers-reduced-motion", "SmartScreen",
    base + "/issues)", base + "/releases/download/" + tag + "/SHA256SUMS.txt)"]) {
    assert(faq.includes(part), support + " içinde eksik bilgi — " + part);
  }
}

function checkPressKit(tag) {
  const doc = text(pressKit);
  const copy = text(listing);
  for (const hook of [
    "Sadece kâğıtları değil, insanları da tara — aldığın her yanlış kişi sığınağı içeriden zehirler.",
    "Scan papers. Scan people. Every wrong admission poisons the shelter from within."
  ]) {
    assert(doc.includes(hook), pressKit + " içinde tanıtım cümlesi eksik — " + hook);
    const short = copy.split("\n").find(line => line.startsWith(hook));
    assert(short && [...short].length <= 300, listing + " kısa açıklaması eksik veya 300 karakteri aşıyor — " + hook);
  }
  const repo = "https://github.com/Zamaneast/sinir-kontrolu-2048";
  const raw = "https://raw.githubusercontent.com/Zamaneast/sinir-kontrolu-2048/" + tag + "/";
  const links = new Set(Array.from(doc.matchAll(/\]\((https:\/\/[^)]+)\)/g), match => match[1]));
  for (const url of [
    "https://zamaneast.github.io/sinir-kontrolu-2048/",
    repo + "/releases/tag/" + tag,
    repo + "/releases/download/" + tag + "/Border-Control-2048-" + tag.slice(1) + "-1080p.mp4",
    repo + "/tree/" + tag + "/steam_store/capsules"
  ]) assert(links.has(url), pressKit + " içinde bağlantı eksik — " + url);
  for (const lang of ["Türkçe", "English"]) {
    assert(doc.includes("## " + lang + "\n"), pressKit + " içinde tanıtım eksik — " + lang);
  }
  for (const lang of ["TR", "EN"]) {
    for (const shot of ["01-mira", "02-reject", "03-high", "06-offer", "09-awards"]) {
      const file = "steam_store/screenshots/" + lang + "/" + shot + ".jpg";
      assert(links.has(raw + file), pressKit + " içinde görsel bağlantısı eksik — " + file);
      try {
        checkJpeg(read(file), 1920, 1080);
      } catch (error) {
        throw Error(file + " — " + error.message);
      }
    }
  }
}

// Stable UI hooks used by the packaged smoke test and the five-shift recording.
// The recorder exercises the actual decisions and verifies the final totals.
function checkCampaignUI() {
  const ids = Array.from(text("index.html").matchAll(/\sid\s*=\s*["']([^"']+)["']/g), match => match[1]);
  for (const id of ["title-play", "radio-bulletin", "radio-text", "begin-shift", "shift-note",
    "discipline", "day-report", "final-screen", "final-count", "total-correct", "total-wrong",
    "report-net", "report-air", "report-correct", "report-wrong", "air-recovery", "air-forecast",
    "total-credits", "total-air",
    "title-awards", "pause-awards", "archive-dialog", "archive-close", "achievement-list", "history-list", "award-toast",
    "airMeter", "airValue", "airFill", "endlessButton", "endlessLabel", "endlessBest",
    "radioEndless", "radioLimit", "radioBestDay", "radioBestCorrect",
    "reportEndless", "reportLimitLabel", "reportLimit", "reportBestDay", "reportBestCorrect",
    "finalEndlessButton", "pauseMenu", "reportMenu", "chapter-day",
    "resume", "scan", "approve", "reject", "sound", "title-sound", "pause-sound"]) {
    assert(ids.filter(value => value === id).length === 1, "index.html içinde bir adet #" + id + " olmalı");
  }
}

function checkAchievements() {
  let records;
  try {
    records = JSON.parse(text(achievements));
  } catch (error) {
    throw Error(achievements + " geçerli JSON olmalı — " + error.message);
  }
  assert(Array.isArray(records) && records.length === awardIds.length,
    achievements + " tam olarak " + awardIds.length + " başarım içeren bir dizi olmalı");
  const seen = new Set();
  for (const [index, record] of records.entries()) {
    const id = record?.id;
    assert(awardIds.includes(id), achievements + " içinde tanınmayan kimlik, kayıt " + (index + 1));
    assert(!seen.has(id), achievements + " içinde tekrarlanan kimlik — " + id);
    seen.add(id);
    for (const lang of ["tr", "en"]) {
      for (const key of ["name", "description"]) {
        const value = record[lang]?.[key];
        assert(typeof value === "string" && value.trim(),
          achievements + " içinde " + id + "." + lang + "." + key + " dolu bir metin olmalı");
      }
    }
  }
  // Read only the data literal. Never execute the game during release checks.
  const game = text("game.js");
  const declaration = "const ACHIEVEMENTS = ";
  const start = game.indexOf(declaration);
  assert(start >= 0, "game.js içinde ACHIEVEMENTS dizisi eksik");
  const end = game.indexOf("];", start + declaration.length);
  assert(end >= 0, "game.js içinde ACHIEVEMENTS dizisi tamamlanmamış");
  let embedded;
  try {
    embedded = JSON.parse(game.slice(start + declaration.length, end + 1));
  } catch (error) {
    throw Error("game.js içindeki ACHIEVEMENTS geçerli JSON olmalı — " + error.message);
  }
  assert.deepEqual(embedded, records, "game.js içindeki başarımlar " + achievements + " ile eşleşmiyor");
}

// Compare active MP3s with their published SHA-256 entries. Archived sources
// may be absent when using the Web Audio fallback or an alternate sound pack.
function checkAudioHashes(files) {
  const active = new Set(files);
  const checked = new Set();
  for (const line of text(provenance).split("\n")) {
    const cells = line.split("|").map(cell => cell.trim());
    const name = cells[1]?.match(/^`([a-z0-9_-]+\.mp3)`$/i)?.[1];
    if (!name || !active.has("audio/" + name)) continue;
    assert(!checked.has(name), provenance + " içinde birden fazla etkin kayıt — " + name);
    const sha = cells.at(-2)?.match(/^`([a-f0-9]{64})`$/i)?.[1];
    assert(sha, provenance + " içinde SHA-256 değeri eksik veya bozuk — " + name);
    const actual = createHash("sha256").update(read("audio/" + name)).digest("hex");
    assert.equal(actual, sha.toLowerCase(), name + " için SHA-256 değeri " + provenance + " ile eşleşmiyor");
    checked.add(name);
  }
  return checked.size;
}

function checkManifest() {
  // Comparing to a fresh, in-memory rendering also detects stale or missing MP3s,
  // unknown keys, invalid base64 and any extra JS without running the submitted code.
  const { generateManifest } = require("../audio/prepare.cjs");
  const { output, count, files } = generateManifest(message => { throw Error(message); });
  // Optional loops and legacy effects may coexist with the four current one-shots.
  const names = ["paper", "stamp", "geiger", "radio", "ambience", "music",
    "stamp_approve", "stamp_reject", "geiger_tick", "alarm_soft"];
  const expected = names.map(name => "audio/" + name + ".mp3").filter(file => fs.existsSync(path.join(root, file)));
  assert.deepEqual(files, expected.sort(), "MP3 kaynakları ile ses listesi eşleşmiyor");
  assert(text("audio/manifest.js") === output,
    "audio/manifest.js kaynaklarla eşleşmiyor. MP3 dosyalarını kontrol et ve node audio/prepare.cjs çalıştır.");
  assert(text("game.js").includes("window.AudioContext"), "Web Audio yedeği eksik");
  return { count, checked: checkAudioHashes(files) };
}

function checkReleaseManifest() {
  let data;
  try {
    data = JSON.parse(text(manifestFile));
  } catch (error) {
    throw Error(manifestFile + " geçerli JSON olmalı — " + error.message);
  }
  const commit = data?.git?.commit;
  if (commit !== undefined && process.env.GITHUB_SHA) {
    assert.equal(commit, process.env.GITHUB_SHA.toLowerCase(), "Dağıtım kimliği GITHUB_SHA ile eşleşmiyor");
  }
  // Rebuild in memory. This checks each source image, including alpha where
  // required. The release gate never writes into the checkout.
  const expected = buildManifest(commit);
  assert.deepEqual(data, expected, manifestFile + " kaynaklarla eşleşmiyor. node scripts/build-release-bundle.cjs çalıştır.");
  return expected;
}

function main() {
  for (const file of required) read(file);
  const tag = checkVersion();
  console.log("OK", tag, "·", required.length, "dosya · web, belgeler ve Windows sürümü");
  const { documents, links, templates } = checkDistribution(root);
  checkSupport(tag);
  console.log("OK", support, "· TR/EN ·", documents, "belge ·", links, "yerel bağlantı ·", templates, "SteamPipe şablonu");
  checkPressKit(tag);
  console.log("OK", pressKit, "· TR/EN · 10 ekran görüntüsü · 1920×1080");
  checkCampaignUI();
  console.log("OK hikâye ve Sonsuz Nöbet · HAVA, telsiz, vardiya, disiplin, rekorlar ve final alanları");
  checkAchievements();
  console.log("OK", achievements, "·", awardIds.length, "benzersiz kimlik · TR/EN ad ve açıklama · arşiv");
  const sounds = checkManifest();
  console.log("OK audio/manifest.js ·", sounds.count, "MP3 ·", sounds.checked, "SHA-256 · Web Audio yedeği");
  const digest = createHash("sha256").update(read(comparison)).digest("hex");
  assert(text(provenance).includes("`" + digest + "`"), comparison + " için SHA-256 değeri " + provenance + " ile eşleşmiyor");
  console.log("OK", comparison, "· SHA-256 · iki rehberde aynı beş kontrol");
  checkPng(read("desktop/icon.png"), 256, 256, true);
  console.log("OK desktop/icon.png · 256×256");
  const manifest = checkReleaseManifest();
  for (const { file, width, height } of manifest.steamImages) {
    console.log("OK", file, width + "×" + height);
  }
  console.log("OK", manifestFile, manifest.git.ref, manifest.git.commit ?? "");
  console.log(tag, "yayın denetimi tamamlandı ·", manifest.steamImages.length, "Steam görseli");
}

try {
  main();
} catch (error) {
  console.error("Yayın denetimi başarısız —", error.message);
  process.exitCode = 1;
}
