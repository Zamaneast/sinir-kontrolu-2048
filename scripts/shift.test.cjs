"use strict";
// Run the same pure rules and save functions shipped in the browser. Supply
// a deterministic shuffle for reproducible failures and a disposable store.
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const assert = require("node:assert/strict");
const game = fs.readFileSync(path.join(__dirname, "../game.js"), "utf8");
const store = new Map();
let seed = 2048;
const math = Object.create(Math);
math.random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2**32);
const api = vm.runInNewContext(game.split("function save()")[0] +
  "\n;({newShift,score,inspect,applicant,processed,totals,finished,doseLimit,recordProgress,loadShift," +
  "resetProgress,profile,validEndless,SAVE,encode:snapshot})",
  { Math: math, localStorage: { getItem: key => store.get(key) ?? null } });
const reload = s => {
  store.set(api.SAVE, JSON.stringify(s));
  return api.loadShift();
};
function choose(s, approve) {
  s.briefed = true;
  const file = api.applicant(s, api.processed(s));
  const correct = api.inspect(s.day, file, s.endless).valid === approve;
  api.score(s, correct, approve);
  api.recordProgress(s, !approve && file.dose >= 30);
}
const next = s => api.newShift(s.day + 1, s.credits, s.sound, s);
const old = api.newShift();
delete old.airQuality;
let story = reload(old);
assert.equal(story.airQuality, 100);
choose(story, false);
assert.equal(story.airQuality, 100);
story = api.newShift();
for (const k of "adadda") choose(story, k === "a");
story = next(story);
assert.equal(story.airQuality, 100);
for (const k of "aaaaaa") choose(story, k === "a");
assert.equal(story.airQuality, 25);
story = next(story);
assert.equal(story.airQuality, 35);
choose(story, true);
assert.equal(story.airQuality, 10);
choose(story, true);
assert(api.finished(story));
assert.equal(story.airQuality, 0);
assert.equal(story.history[0].rank, "contaminated");
assert(!story.achievements.includes("BANKRUPT_SHIFT"));
assert.equal(reload(reload(story)).history.length, 1);
const initial = api.newShift();
let run = api.newShift(1, 0, false, { endless:true });
let names = new Set(), yesterday = new Set();
for (let day = 1; day <= 40; day++) {
  assert.equal(run.bestEndlessDay, day);
  assert.equal(api.doseLimit(day, true), Math.max(20, 30 - Math.max(0, day - 3)));
  const today = new Set();
  for (let i = 0; i < 6; i++) {
    const p = api.applicant(run, i);
    assert(!p.event && !names.has(p.name) && !yesterday.has(p.name));
    names.add(p.name);
    today.add(p.name);
    const valid = api.inspect(day, p, true).valid;
    assert.equal(valid, run.permits[i] % 10 === 0);
    choose(run, valid);
    assert(api.validEndless(run));
    const copy = reload(api.encode(initial, run));
    assert.equal(copy.bestEndlessCorrect, (day - 1) * 6 + i + 1);
    assert.equal(copy.achievements.length, 0);
    assert.equal(copy.history.length, 0);
    assert.equal(copy.correct, 0);
    run = { ...copy.endlessShift, ...api.profile(copy) };
    assert(!api.finished(run));
  }
  if (day % 5 === 0) {
    assert.equal(names.size, 30);
    names.clear();
  }
  yesterday = today;
  run = next(run);
}
assert.equal(run.credits, 1600);
while (!api.finished(run)) {
  choose(run, true);
  if (api.processed(run) === 6 && !api.finished(run)) run = next(run);
}
assert.equal(run.history[0].rank, "contaminated");
assert(run.history[0].endless && run.credits > 0);
assert.equal(run.achievements.length, 0);
const last = reload(api.encode(initial, run));
const freshStory = api.resetProgress(last, true);
assert.equal(freshStory.bestEndlessCorrect, run.bestEndlessCorrect);
assert.equal(freshStory.bestEndlessDay, run.day);
const fresh = api.resetProgress(run, true);
const first = api.applicant(fresh, 0);
choose(fresh, !api.inspect(1, first, true).valid);
assert(api.finished(fresh));
assert.equal(fresh.credits, -15);
assert.equal(fresh.history[0].rank, "failed");
assert.equal(fresh.achievements.length, 0);
assert.equal(reload(api.encode(initial, fresh)).history.length, 2);
last.endlessShift.deck.fill(0);
assert.equal(reload(last).endlessShift, null);
assert.equal(reload(last).bestEndlessDay, run.day);
console.log("PASS air, endings, 40 endless days, reshuffles, atomic reloads, records and campaign isolation");
