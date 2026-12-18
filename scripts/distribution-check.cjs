"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const docs = [
  "steam_store/PUBLISH_STEPS.md", "steam_store/PRESS_KIT.md",
  "steam_store/LAUNCH_CHECKLIST.md", "steam_store/STEAM_LISTING.md", "steam_store/SUPPORT_FAQ.md",
  "audio/README.md", "audio/LICENSES.md"
];
const comparisonOrder = "İlk 12 saniye v1.1.1, son 12 saniye v1.2.0.";
function read(file) {
  const text = fs.readFileSync(file, "utf8");
  assert(text.trim(), file + " boş");
  return text;
}

// Skip Markdown examples. Keep the text of inline code in headings for their slugs.
function prose(file) {
  let fence;
  return read(file).split(/\r?\n/).filter(line => {
    if (fence) {
      if (fence.test(line)) fence = null;
      return false;
    }
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (marker) fence = new RegExp("^ {0,3}" + marker[1][0] + "{" + marker[1].length + ",}\\s*$");
    return !marker && !/^(?: {4}|\t)/.test(line);
  }).join("\n");
}

function headings(file) {
  const ids = new Set();
  for (const [, title] of prose(file).matchAll(/^ {0,3}#{1,6}[ \t]+(.+)$/gm)) {
    const slug = title.replace(/[ \t]+#+[ \t]*$/, "").trim().replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .toLowerCase().replace(/[^\p{L}\p{M}\p{N} _-]/gu, "").replaceAll(" ", "-");
    let id = slug;
    for (let i = 1; ids.has(id); i++) id = slug + "-" + i;
    ids.add(id);
  }
  return ids;
}

function checkLinks(root, file) {
  const text = prose(file).replace(/(`+).*?\1/g, "");
  const links = /(?:\]\(\s*|^ {0,3}\[[^\]\n]+\]:[ \t]*)(?:<([^>\n]+)>|((?:[^\s()]|\([^()\n]*\))+))/gm;
  let count = 0;
  for (const [, angled, plain] of text.matchAll(links)) {
    const url = angled || plain;
    if (/^(?:[a-z][a-z\d+.-]*:|\/)/i.test(url)) continue;
    const [raw, anchor] = url.split("#", 2);
    const name = decodeURIComponent(raw.split("?")[0]);
    const target = name ? path.resolve(path.dirname(file), name) : file;
    const relative = path.relative(root, target);
    const message = path.basename(file) + " içinde geçersiz bağlantı " + url;
    assert(!path.isAbsolute(relative) && !/^\.\.(?:[\\/]|$)/.test(relative), message);
    const stat = fs.statSync(target, { throwIfNoEntry: false });
    assert(stat?.isFile() || stat?.isDirectory(), message);
    // Windows can open mismatched names that fail on the published site.
    let dir = root;
    for (const part of relative.split(path.sep).filter(Boolean)) {
      assert(fs.readdirSync(dir).includes(part), message);
      dir = path.join(dir, part);
    }
    if (anchor && /\.md$/i.test(target)) assert(headings(target).has(decodeURIComponent(anchor)), message);
    count++;
  }
  return count;
}

// The two SteamPipe templates only use quoted strings and nested KeyValues blocks.
function parseVdf(file) {
  const tokens = read(file).match(/"[^"\r\n]*"|\/\/[^\n]*|[{}]|\S+/g).filter(t => !t.startsWith("//"));
  const error = path.basename(file) + " içinde bozuk veya yinelenen VDF anahtarı";
  let pos = 0;
  function string() {
    const token = tokens[pos++];
    assert(token?.startsWith('"') && token.endsWith('"') && token.slice(1, -1).trim(), error);
    return token.slice(1, -1);
  }
  function block() {
    const result = {};
    while (pos < tokens.length && tokens[pos] !== "}") {
      const key = string();
      assert(!(key in result), error);
      if (tokens[pos] === "{") {
        pos++;
        result[key] = block();
        assert(tokens[pos++] === "}", error);
      } else result[key] = string();
    }
    return result;
  }
  const data = block();
  assert(pos === tokens.length, error);
  return data;
}

function finalChecks(file) {
  const heading = "## Yayın Öncesi Son 5 Kontrol";
  const lines = prose(file).split("\n");
  const i = lines.indexOf(heading);
  const name = path.basename(file);
  assert(i >= 0 && i === lines.lastIndexOf(heading), name + " içinde tek bir " + heading + " bölümü gerekli");
  const body = lines.slice(i + 1);
  const end = body.findIndex(line => /^#{1,6} /.test(line));
  const block = body.slice(0, end < 0 ? undefined : end).join("\n").trim();
  const items = block.split("\n");
  assert(items.length === 5 && items.every(line => /^- \[[ xX]\] .+/.test(line)), name + " içinde beş kontrol gerekli");
  for (const part of ["](Ses-Karsilastirmasi.mp3)", comparisonOrder, "Windows 10/11", "Steamworks", "SteamPipe"]) {
    assert(block.includes(part), name + " içinde son kontroller eksik — " + part);
  }
  return block;
}

function checkDistribution(root) {
  assert(path.isAbsolute(root), "Mutlak proje yolu gerekli");
  const store = path.join(root, "steam_store");
  const links = docs.reduce((sum, name) => sum + checkLinks(root, path.join(root, name)), 0);
  const launch = finalChecks(path.join(store, "LAUNCH_CHECKLIST.md"));
  const publish = finalChecks(path.join(store, "PUBLISH_STEPS.md"));
  assert.equal(launch, publish, "LAUNCH_CHECKLIST.md ve PUBLISH_STEPS.md son beş kontrolü aynı olmalı");
  const app = parseVdf(path.join(store, "steampipe", "app_build.vdf"));
  const depot = parseVdf(path.join(store, "steampipe", "depot_build_win64.vdf"));
  const desc = app.AppBuild?.Desc;
  assert(typeof desc === "string", "app_build.vdf içinde Desc gerekli");
  assert.deepEqual(app, { AppBuild: {
    AppID: "APP_ID", Desc: desc, Preview: "1",
    ContentRoot: "..\\content\\win64", BuildOutput: "..\\output\\win64",
    Depots: { DEPOT_ID: "depot_build_win64.vdf" }
  } }, "app_build.vdf güvenli önizleme şablonuyla eşleşmiyor");
  assert.deepEqual(depot, { DepotBuild: {
    DepotID: "DEPOT_ID",
    FileMapping: { LocalPath: "Border Control 2048.exe", DepotPath: ".", Recursive: "0" }
  } }, "depot_build_win64.vdf yalnızca taşınabilir EXE dosyasını içermeli");
  return { documents: docs.length, links, templates: 2 };
}

module.exports = { checkDistribution, comparisonOrder };
