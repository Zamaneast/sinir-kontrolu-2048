"use strict";

// node scripts/distribution-check.test.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { checkDistribution, comparisonOrder } = require("./distribution-check.cjs");

const tmp = path.resolve(os.tmpdir());
const root = fs.mkdtempSync(path.join(tmp, "distribution-check-"));
const store = path.join(root, "steam_store");
const scripts = path.join(store, "steampipe");
const run = () => checkDistribution(root);
let rejected = 0;

function invalid(file, transform) {
  const original = fs.readFileSync(file, "utf8");
  const changed = transform(original);
  assert.notEqual(changed, original, "Test did not alter " + file);
  fs.writeFileSync(file, changed);
  try {
    assert.throws(run, e => e.message.includes(path.basename(file)), file);
    rejected++;
  } finally {
    fs.writeFileSync(file, original);
  }
}

try {
  fs.mkdirSync(scripts, { recursive: true });
  const app = path.join(scripts, "app_build.vdf");
  const depot = path.join(scripts, "depot_build_win64.vdf");
  for (const dest of [app, depot]) {
    fs.copyFileSync(path.join(__dirname, "../steam_store/steampipe", path.basename(dest)), dest);
  }
  fs.writeFileSync(path.join(root, "game notes.md"), "# Kayıtlar\n## Türkçe\n## Türkçe\n");
  const docs = ["PUBLISH_STEPS.md", "PRESS_KIT.md", "STEAM_LISTING.md", "SUPPORT_FAQ.md"]
    .map(name => path.join(store, name));
  const examples = [
    "    [Kod](yok)", "# Hızlı yardım #", "[Yerel](#hızlı-yardım)", "[Dosya](PRESS_KIT.md)",
    "[Dizin](steampipe/)", "[Başlık](../game%20notes.md#t%C3%BCrk%C3%A7e-1)",
    "[Başlık](<../game notes.md#kayıtlar>)", "[Uzak](https://example.org/)",
    "[Posta](mailto:test@example.org)", "`[Örnek](yok)`", "~~~js", "[Yok](yok)", "~~~",
    "```", "## Gizli", "[Örnek](eksik)", "```", "    [Kod](yok)"
  ].join("\n");
  for (const file of docs) fs.writeFileSync(file, examples);
  const checklist = path.join(store, "LAUNCH_CHECKLIST.md");
  const block = [
    "## Yayın Öncesi Son 5 Kontrol", "",
    "- [ ] [Ses](Ses-Karsilastirmasi.mp3) " + comparisonOrder,
    "- [ ] Windows 10/11", "- [ ] Girişler", "- [ ] Steamworks", "- [ ] SteamPipe"
  ].join("\n");
  fs.writeFileSync(path.join(store, "Ses-Karsilastirmasi.mp3"), "fixture");
  fs.writeFileSync(checklist, block + "\n\n## Diğer adımlar\n");
  fs.appendFileSync(docs[0], "\n" + block);
  const audio = path.join(root, "audio");
  const guide = path.join(audio, "README.md"), sources = path.join(audio, "LICENSES.md");
  fs.mkdirSync(audio);
  fs.writeFileSync(guide, "[Kaynak](LICENSES.md)\n[Destek](../steam_store/SUPPORT_FAQ.md)");
  fs.writeFileSync(sources, "[Ses](README.md)");
  const expected = { documents: 7, links: 25, templates: 2 };
  assert.deepEqual(run(), expected);
  invalid(checklist, s => s.replace("## Yayın", "## Eksik"));
  invalid(checklist, s => s + "\n" + block);
  invalid(checklist, s => s.replace("- [ ] Girişler\n", ""));
  invalid(checklist, s => s.replace("v1.1.1", "v1.2.0"));
  invalid(checklist, s => s.replace("SteamPipe", "Diğer"));
  invalid(docs[0], s => s.replace("Girişler", "Farklı kontrol"));
  invalid(docs[0], s => s.replace("Ses-Karsilastirmasi.mp3", "eksik.mp3"));
  invalid(guide, s => s.replace("LICENSES.md", "licenses.md"));
  invalid(guide, s => s.replace("../steam_store/", "../missing/"));
  invalid(sources, s => s.replace("README.md", "README.md#missing"));
  for (const file of docs) invalid(file, s => "[Silinmiş](yok.md)\n" + s);
  for (const target of ["yok/", "#gizli", "PRESS_KIT.md#eksik", "eksik.png", "../../escape",
    "press_kit.md", "SteamPipe/app_build.vdf"]) {
    invalid(docs[0], s => s + "\n![Eksik](" + target + ")");
  }
  for (const file of [app, depot]) {
    invalid(file, () => "");
    invalid(file, () => "  \n\t");
    invalid(file, s => s.trim().slice(0, -1));
    invalid(file, s => s.replace('"DEPOT_ID"', '"123456"'));
  }
  for (const key of ["AppID", "Desc", "Preview", "ContentRoot", "BuildOutput", "Depots"]) {
    invalid(app, s => s.replace('"' + key + '"', '"missing"'));
  }
  for (const key of ["DepotID", "FileMapping", "LocalPath", "DepotPath", "Recursive"]) {
    invalid(depot, s => s.replace('"' + key + '"', '"missing"'));
  }
  invalid(app, s => s.replace('"APP_ID"', '"12345"'));
  invalid(app, s => s.replace('"1"', '"0" // "Preview" "1"'));
  invalid(app, s => s.replace('"1"', '"1" "Preview" "0"'));
  invalid(app, s => s.replace('"1"', '"1" "SetLive" "beta"'));
  invalid(depot, s => s.replace("Border Control 2048.exe", "*"));
  invalid(depot, s => s.replace('"0"', '"1"'));
  run();
  console.log("PASS distribution:", expected.links, "local links, 2 templates,", rejected, "rejected examples");
} finally {
  assert(path.dirname(root) === tmp && path.basename(root).startsWith("distribution-check-"));
  fs.rmSync(root, { recursive: true, force: true });
}
