"use strict";
// Node 24. The tracked copy identifies a tag. A separate distribution copy can
// also identify the commit to which that tag resolves, without a circular hash.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");
const { checkPng, checkJpeg } = require("./check-image.cjs");
const { generateManifest } = require("../audio/prepare.cjs");

const root = path.resolve(__dirname, "..");
const version = "1.1.0";
const manifestFile = "steam_store/RELEASE_MANIFEST.json";
const awardIds = [
  "FIRST_SHIFT", "CLEAN_HANDS", "BRIBE_TAKER", "MERCIFUL_GUARD",
  "RADIATION_HAWK", "PERFECT_RUN", "SURVIVOR_FIVE", "BANKRUPT_SHIFT"
];
const images = [
  "header_capsule_920x430.png", "small_capsule_462x174.png",
  "main_capsule_1232x706.png", "library_capsule_600x900.png",
  "vertical_capsule_748x896.png", "library_hero_3840x1240.png",
  "library_logo_1280x720.png", "page_background_1438x810.png",
  "client_icon_184x184.jpg", "shortcut_icon_128x128.png"
];

function describeImage(name) {
  const file = "steam_store/capsules/" + name;
  const full = path.join(root, file);
  const [, width, height] = name.match(/_(\d+)x(\d+)\./);
  try {
    assert(fs.lstatSync(full).isFile(), "Normal dosya bekleniyor");
    const data = fs.readFileSync(full);
    if (name.endsWith(".jpg")) checkJpeg(data, +width, +height);
    else checkPng(data, +width, +height, /^(library_logo|shortcut_icon)_/.test(name));
  } catch (error) {
    throw Error(file + " — " + error.message);
  }
  return { file, width: +width, height: +height };
}

function buildManifest(commit) {
  const git = { ref: "refs/tags/v" + version };
  if (commit !== undefined) {
    assert(typeof commit === "string" && /^(?!0{40}$)[a-f0-9]{40}$/i.test(commit),
      "Commit kimliği 40 onaltılık karakterden oluşmalı");
    git.commit = commit.toLowerCase();
  }
  const records = JSON.parse(fs.readFileSync(path.join(root, "steam_store/ACHIEVEMENTS.json"), "utf8"));
  const achievements = records.map(record => record.id);
  assert.deepEqual([...achievements].sort(), [...awardIds].sort(), "ACHIEVEMENTS.json kimlikleri eksik veya farklı");
  const mp3Files = fs.readdirSync(path.join(root, "audio"))
    .filter(name => /\.mp3$/i.test(name)).sort().map(name => "audio/" + name);
  const { files: externalMp3 } = generateManifest(message => { throw Error(message); });
  assert.deepEqual(externalMp3, mp3Files, "audio/ içinde desteklenmeyen MP3 dosyası var");
  return {
    version, git,
    steamImages: images.map(describeImage),
    achievements,
    audio: { webAudio: true, externalMp3 },
    windows: { productName: "Border Control 2048", architecture: "x64", file: "Border Control 2048.exe", version }
  };
}

function main() {
  const { values: { commit, out } } = parseArgs({
    options: { commit: { type: "string" }, out: { type: "string" } }
  });
  const tracked = path.join(root, manifestFile);
  if (out !== undefined) assert(out.trim(), "--out için bir dosya yolu belirt");
  const output = out ? path.resolve(out) : tracked;
  if (commit !== undefined) {
    assert(path.relative(tracked, output) !== "", "--commit için --out ile ayrı dağıtım dosyası belirt");
  }
  const data = buildManifest(commit);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log("OK", output, "·", data.git.ref, data.git.commit ?? "");
}

module.exports = { version, manifestFile, awardIds, buildManifest };
if (require.main === module) {
  try { main(); }
  catch (error) {
    console.error("Yayın manifesti oluşturulamadı —", error.message);
    process.exitCode = 1;
  }
}
