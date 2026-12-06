import { test } from "node:test";
import assert from "node:assert/strict";
import {
  parseIds,
  differences,
  shared,
  identicalProfiles,
  nextPicks,
  MAX_COMPARE,
} from "../src/lib/compare.ts";

const axes = ["smoke", "sweet", "fruit"] as const;
const mk = (
  id: string,
  smoke: number,
  sweet: number,
  fruit: number,
  tier = 1,
) => ({ id, name: id.toUpperCase(), tier, profile: { smoke, sweet, fruit } });
const soft = mk("soft", 0, 5, 4);
const peat = mk("peat", 5, 1, 1);
const mid = mk("mid", 2, 3, 3);
const sherry = mk("sherry", 0, 4, 5, 2);
const islay = mk("islay", 5, 2, 1, 2);
const blend = mk("blend", 3, 3, 2);
const all = [soft, peat, mid, sherry, islay, blend];

test("parseIds keeps known ids, drops repeats, caps at the max", () => {
  const valid = new Set(all.map((i) => i.id));
  assert.deepEqual(parseIds("soft, nope,soft,peat", valid), ["soft", "peat"]);
  assert.equal(parseIds("soft,peat,mid,sherry", valid).length, MAX_COMPARE);
  assert.deepEqual(parseIds(null, valid), []);
  assert.deepEqual(parseIds("", valid), []);
});

test("differences for two: biggest gap first, small gaps ignored", () => {
  assert.deepEqual(differences([soft, peat], axes), [
    "PEAT is smokier (+5)",
    "SOFT is sweeter (+4)",
    "SOFT is fruitier (+3)",
  ]);
  assert.deepEqual(differences([soft, sherry], axes), []); // all gaps < 2
  assert.deepEqual(differences([soft], axes), []);
});

test("differences for three name the most and least", () => {
  assert.equal(
    differences([soft, peat, mid], axes)[0],
    "Most smoke: PEAT (5); least: SOFT (0)",
  );
});

test("shared lists axes where every pick scores 3+", () => {
  assert.deepEqual(shared([soft, sherry], axes), ["sweetness", "fruit"]);
  assert.deepEqual(shared([soft, peat], axes), []);
});

test("identicalProfiles spots same-style twins", () => {
  assert.equal(identicalProfiles([soft, { ...soft, id: "twin" }], axes), true);
  assert.equal(identicalProfiles([soft, peat], axes), false);
  assert.equal(identicalProfiles([soft], axes), false);
});

test("nextPicks: a blend pick, then one per favourite, no repeats, skips tasted and picks", () => {
  const got = nextPicks([soft, peat], all, axes, new Set(["mid"]));
  assert.equal(got[0]!.reason, "More like all of these");
  assert.equal(got[0]!.from, null);
  assert.equal(got[1]!.item.id, "sherry"); // liked soft best -> away from peat
  assert.equal(got[2]!.item.id, "islay"); // liked peat best -> away from soft
  const ids = got.map((p) => p.item.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ["soft", "peat", "mid"]) assert.ok(!ids.includes(id));
});

test("nextPicks with one pick gives the closest other drink; empty when nothing left", () => {
  const one = nextPicks([soft], all, axes, new Set());
  assert.equal(one.length, 1);
  assert.equal(one[0]!.item.id, "sherry");
  assert.deepEqual(nextPicks([], all, axes, new Set()), []);
  assert.deepEqual(nextPicks([soft, peat], [soft, peat], axes, new Set()), []);
});
