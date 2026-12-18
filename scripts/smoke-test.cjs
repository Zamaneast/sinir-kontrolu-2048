"use strict";
// node scripts/smoke-test.cjs
// Run the shipped script with a disposable store and a minimal view. No browser,
// network, file downloads or access to a player's real profile are needed.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = name => fs.readFileSync(path.resolve(__dirname, "..", name), "utf8");
const game = read("game.js");
const html = read("index.html");
const slot = "sinir-kontrolu-2048:shift-v5";

function boot({ value = null, blocked = false, full = false } = {}) {
  const storage = {
    getItem(key) {
      if (blocked) throw new Error("Access denied");
      return key === slot ? value : null;
    },
    setItem(key, data) {
      if (full) throw new Error("Quota exceeded");
      if (key === slot) value = data;
    }
  };
  const elements = new Map();
  const noop = () => {};
  const el = id => {
    assert(elements.has(id), "Missing element #" + id);
    return elements.get(id);
  };
  function element(id) {
    return { id, dataset: {}, style: { setProperty: noop }, classList: { add: noop, remove: noop, toggle: noop },
      parentElement: {dataset:{}}, setAttribute: noop, contains: () => false,
      focus() { document.activeElement = this; }, click() { this.onclick?.(); } };
  }
  for (const match of html.matchAll(/\bid="([^"]+)"/g)) elements.set(match[1], element(match[1]));
  const document = { body: element(), documentElement: element(), getElementById: el,
    addEventListener: noop, querySelectorAll: () => [] };
  const context = vm.createContext({ document, localStorage: storage, window: { addEventListener: noop },
    innerWidth: 960, innerHeight: 540, performance, setTimeout: noop, clearTimeout: noop });
  vm.runInContext(game, context, {filename:"game.js"});
  const run = code => vm.runInContext(code, context);
  return { el, run, stored: () => value };
}

const normal = boot();
assert(normal.el("menu-warning").hidden);
for (const value of ["{", "null", "[]", '{"day":99}', '{"day":1,"choices":null}']) {
  const app = boot({value});
  assert.equal(app.run("phase"), "title");
  assert(!app.el("menu-warning").hidden);
  assert.equal(app.stored(), value, "Opening must not replace damaged data");
  app.el("title-play").click();
  assert.equal(app.run("phase"), "radio");
  assert(app.el("menu-warning").hidden);
  assert(JSON.parse(app.stored()).active);
}
for (const config of [{blocked:true}, {full:true}]) {
  const app = boot(config);
  assert(!app.el("menu-warning").hidden);
  const tr = app.el("menu-warning").textContent;
  app.el("title-lang").click();
  assert.notEqual(app.el("menu-warning").textContent, tr);
  app.el("title-play").click();
  app.el("begin-shift").click();
  app.el("approve").click();
  assert(!app.el("storage-warning").hidden);
  app.run("pause(); returnToMenu(); startEndless(); enterDesk(); pause(); returnToMenu()");
  assert.equal(app.stored(), null);
  assert.equal(app.run("state.correct"), 1);
  assert.equal(app.run("state.endlessShift.day"), 1);
  assert(app.run("decodeBackup(encodeBackup(parkedStory, state))"));
}
console.log("PASS startup, damaged JSON, denied reads, quota, session-only mode switches");

const {el,run,stored} = normal;
run("startShift(newShift()); enterDesk()");
// A saved day boundary, a settled award and then an independent endless slot.
for (const action of "adadda") {
  el(action === "a" ? "approve" : "reject").click();
  run("cancelTimer(); showApplicant()");
}
assert.equal(run("phase"), "report");
run("returnToMenu(); startEndless(); enterDesk()");
run("decide(inspect(state.day, displayed, true).valid)");
const backup = run("encodeBackup(parkedStory, state)");
const expected = JSON.parse(stored());
assert.deepEqual(JSON.parse(backup).save, expected);
assert.equal(expected.correct, 6);
assert(expected.achievements.includes("FIRST_SHIFT"));
assert.equal(expected.endlessShift.correct, 1);
assert.equal(expected.bestEndlessCorrect, 1);
assert.equal(JSON.stringify(run("decodeBackup(encodeBackup(parkedStory, state))")), stored());
run("pause(); returnToMenu(); startShift(state)");
assert.equal(run("phase"), "report");
assert.equal(run("state.endlessShift.correct"), 1);

async function restore(contents) {
  const file = { name:"save.json", size:Buffer.byteLength(contents), text:async () => contents };
  el("save-file").files = [file];
  await el("save-file").onchange();
}
async function main() {
  run("returnToMenu(); replaceProgress(emptySlot()); dialog = 'archive'");
  const original = stored();
  const invalid = ["{", "null", "[]", "{}", "x".repeat(65537)];
  for (const change of [
    b => b.version++, b => b.format = "other", b => delete b.save.history,
    b => b.save.airQuality = -1, b => b.save.credits++, b => b.save.achievements.push("fake"),
    b => b.save.history.push({}), b => b.save.endlessShift.deck.fill(0),
    b => b.save.endlessShift.permits[0] = 999999, b => b.save.bestEndlessCorrect = -1
  ]) {
    const b = JSON.parse(backup);
    change(b);
    invalid.push(JSON.stringify(b));
  }
  for (const value of invalid) {
    await restore(value);
    assert.equal(run("dialog"), "archive");
    assert.equal(el("transfer-status").textContent, run("t('badBackup')"));
    assert.equal(run("JSON.stringify(state)"), original);
    assert.equal(stored(), original);
  }
  await restore(backup);
  assert.equal(run("dialog"), "restore");
  el("cancel-restore").click();
  assert.equal(stored(), original);
  await restore(backup);
  el("confirm-restore").click();
  assert.equal(run("phase"), "title");
  assert.deepEqual(JSON.parse(stored()), expected);
  assert.equal(boot({value:stored()}).stored(), stored());
  console.log("PASS backup round trip, preview, cancel, confirm, reload and", invalid.length, "invalid files");

  run("startShift({...newShift(), airQuality:75, briefed:true})");
  for (const [air,stage] of [[50,"warning"], [25,"critical"], [0,"critical"]]) {
    run("score(state, false, true); recordProgress(state); drawCounters(); save()");
    assert.equal(run("document.body.dataset.air"), stage);
    assert.equal(JSON.parse(stored()).airQuality, air);
  }
  run("showReport()");
  assert.equal(el("report-title").textContent, run("t('airFail')"));
  assert.equal(JSON.parse(stored()).history[0].rank, "contaminated");
  assert(el("air-recovery").hidden);
  console.log("PASS AIR 50 / 25 / 0, contamination and history");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
