import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mapPoint,
  cornerOf,
  spread,
  mapNeighbours,
  relax,
  placeLabels,
  labelBox,
  mapSpecs,
} from "../src/lib/flavourMap.ts";
import { bottles } from "../src/data/tasting.ts";
import { beerStyles } from "../src/data/knowledge.ts";

const islay = { smoke: 5, fruit: 2, sweet: 2, spice: 2, maritime: 5, body: 4 };
const speyside = {
  smoke: 0,
  fruit: 4,
  sweet: 4,
  spice: 1,
  maritime: 0,
  body: 2,
};
const sherry = { smoke: 0, fruit: 4, sweet: 4, spice: 3, maritime: 0, body: 4 };

test("whisky: smoke drives x, body/sweet/spice (stretched to the shelf) drive y", () => {
  assert.deepEqual(mapPoint("whisky", islay), { x: 5, y: 2.5 });
  assert.deepEqual(mapPoint("whisky", speyside), { x: 0, y: 1.3 });
  assert.deepEqual(mapPoint("whisky", sherry), { x: 0, y: 3.8 });
});

test("beer: roast/malt drive x, bitter/hops drive y", () => {
  const pils = { bitter: 3, malt: 2, hopAroma: 3, body: 2, sour: 0, roast: 0 };
  const stout = { bitter: 3, malt: 3, hopAroma: 1, body: 3, sour: 0, roast: 5 };
  assert.deepEqual(mapPoint("beer", pils), { x: 0.7, y: 3 });
  assert.deepEqual(mapPoint("beer", stout), { x: 4.3, y: 2 });
});

test("mapPoint treats missing axes as 0 and stays within 0-5", () => {
  assert.deepEqual(mapPoint("beer", {}), { x: 0, y: 0 });
  const big = mapPoint("whisky", {
    smoke: 9,
    maritime: 9,
    body: 9,
    sweet: 9,
    spice: 9,
  });
  assert.deepEqual(big, { x: 5, y: 5 });
});

test("cornerOf names the quadrant", () => {
  const c = mapSpecs.whisky.corners;
  assert.equal(cornerOf("whisky", { x: 5, y: 3 }), c[1]);
  assert.equal(cornerOf("whisky", { x: 0, y: 3.8 }), c[0]);
  assert.equal(cornerOf("whisky", { x: 0, y: 2.3 }), c[2]);
  assert.equal(cornerOf("whisky", { x: 4, y: 1 }), c[3]);
  assert.equal(cornerOf("whisky", { x: 2.5, y: 2.5 }), c[1]);
  assert.equal(cornerOf("whisky", { x: 2.4, y: 2.4 }), c[2]);
});

test("spread leaves lone points alone and fans out shared spots", () => {
  const placed = spread([
    { item: "a", x: 1, y: 1 },
    { item: "b", x: 3, y: 3 },
    { item: "c", x: 3, y: 3 },
    { item: "d", x: 3, y: 3 },
  ]);
  const a = placed.find((p) => p.item === "a")!;
  assert.equal(a.dx, 1);
  assert.equal(a.dy, 1);
  const group = placed.filter((p) => p.x === 3);
  assert.equal(group.length, 3);
  const spots = new Set(
    group.map((p) => `${p.dx.toFixed(3)},${p.dy.toFixed(3)}`),
  );
  assert.equal(spots.size, 3, "each shared dot gets its own spot");
  for (const p of group) {
    assert.ok(Math.abs(Math.hypot(p.dx - 3, p.dy - 3) - 0.22) < 1e-9);
  }
});

test("spread is stable for the same input", () => {
  const pts = [
    { item: "x", x: 2, y: 2 },
    { item: "y", x: 2, y: 2 },
  ];
  assert.deepEqual(spread(pts), spread(pts));
});

test("mapNeighbours returns the closest others, nearest first", () => {
  const placed = spread([
    { item: { id: "me" }, x: 0, y: 0 },
    { item: { id: "far" }, x: 5, y: 5 },
    { item: { id: "near" }, x: 1, y: 0 },
    { item: { id: "mid" }, x: 2, y: 2 },
  ]);
  const me = placed.find((p) => p.item.id === "me")!;
  assert.deepEqual(
    mapNeighbours(me, placed, 2).map((p) => p.item.id),
    ["near", "mid"],
  );
});

test("relax pushes crowded dots at least `gap` apart and keeps true positions", () => {
  const crowd = spread([
    { item: "a", x: 0.8, y: 2.3 },
    { item: "b", x: 0.8, y: 2.3 },
    { item: "c", x: 1, y: 2.3 },
    { item: "d", x: 0.8, y: 2 },
    { item: "e", x: 0, y: 2.3 },
    { item: "f", x: 0, y: 2.3 },
    { item: "g", x: 0.3, y: 2.3 },
  ]);
  const out = relax(crowd, 0.26, 200);
  for (let i = 0; i < out.length; i++) {
    for (let j = i + 1; j < out.length; j++) {
      const d = Math.hypot(out[i]!.dx - out[j]!.dx, out[i]!.dy - out[j]!.dy);
      assert.ok(d >= 0.25, `${out[i]!.item}-${out[j]!.item} only ${d.toFixed(3)} apart`);
    }
  }
  assert.deepEqual(
    out.map((p) => [p.x, p.y]),
    crowd.map((p) => [p.x, p.y]),
  );
  assert.deepEqual(relax(crowd), relax(crowd));
});

test("relax separates dots that sit exactly on top of each other", () => {
  const out = relax([
    { item: "a", x: 2, y: 2, dx: 2, dy: 2 },
    { item: "b", x: 2, y: 2, dx: 2, dy: 2 },
  ]);
  assert.ok(Math.hypot(out[0]!.dx - out[1]!.dx, out[0]!.dy - out[1]!.dy) >= 0.25);
});

test("placeLabels goes right by default and dodges a neighbour's dot and label", () => {
  const bounds = { x: 0, y: 0, w: 400, h: 400 };
  const sides = placeLabels(
    [
      { cx: 100, cy: 100, r: 8, w: 60, h: 12 },
      { cx: 130, cy: 100, r: 8, w: 60, h: 12 },
    ],
    bounds,
  );
  assert.equal(sides[0], "left", "right is blocked by the neighbour's dot");
  assert.equal(sides[1], "right");
});

test("placeLabels keeps labels inside the bounds and gives up when boxed in", () => {
  const bounds = { x: 0, y: 0, w: 100, h: 100 };
  assert.deepEqual(placeLabels([{ cx: 95, cy: 50, r: 4, w: 40, h: 12 }], bounds), ["left"]);
  const boxed = placeLabels([{ cx: 50, cy: 50, r: 4, w: 200, h: 12 }], bounds);
  assert.deepEqual(boxed, [null]);
});

test("labelBox sits beside the dot with a small gap", () => {
  assert.deepEqual(labelBox("right", 10, 10, 5, 20, 10), { x: 19, y: 5, w: 20, h: 10 });
  assert.deepEqual(labelBox("above", 10, 50, 5, 20, 10), { x: 0, y: 31, w: 20, h: 10 });
});

test("placeLabels falls back to above, right-aligned, at the right edge", () => {
  const bounds = { x: 0, y: 0, w: 200, h: 200 };
  const sides = placeLabels(
    [
      { cx: 150, cy: 100, r: 6, w: 40, h: 12 },
      { cx: 195, cy: 100, r: 4, w: 80, h: 12 },
    ],
    bounds,
  );
  assert.deepEqual(sides, ["left", "aboveEnd"]);
});

test("real shelf and styles: page settings keep every dot apart and on its named side", () => {
  for (const [kind, list] of [
    ["whisky", bottles.map((b) => ({ id: b.id, profile: b.profile }))],
    ["beer", beerStyles.map((b) => ({ id: b.id, profile: b.profile }))],
  ] as const) {
    const out = relax(
      spread(list.map((d) => ({ item: d, ...mapPoint(kind, d.profile) }))),
    );
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        const d = Math.hypot(out[i]!.dx - out[j]!.dx, out[i]!.dy - out[j]!.dy);
        assert.ok(d >= 0.25, `${kind}: ${out[i]!.item.id}/${out[j]!.item.id} ${d.toFixed(3)}`);
      }
    }
    for (const p of out) {
      if (p.y === 2.5) assert.ok(p.dy >= 2.5 - 0.05, `${kind}: ${p.item.id} drawn below the midline`);
    }
  }
});
