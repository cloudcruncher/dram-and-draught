import { test } from "node:test";
import assert from "node:assert/strict";
import {
  beerGlassSvg,
  whiskyBottleSvg,
  glassShape,
  beerHex,
  whiskyHex,
} from "../src/lib/drinkArt.ts";

test("every style guide glass maps to a drawn shape", () => {
  assert.equal(glassShape("Nonic pint"), "pint");
  assert.equal(glassShape("Tulip pint"), "pint");
  assert.equal(glassShape("Tall pilsner glass"), "pilsner");
  assert.equal(glassShape("Tall vase-shaped weizen glass"), "weizen");
  assert.equal(glassShape("Teku or tulip"), "tulip");
  assert.equal(glassShape("Snifter"), "tulip");
  assert.equal(glassShape("Stein or mug"), "mug");
  assert.equal(glassShape("Gueuze tumbler or flute"), "tumbler");
});

test("beer glass uses the style colour, haze only for hazy beers", () => {
  const hazy = beerGlassSvg("hazy", "Teku or tulip", "Hazy IPA");
  const clear = beerGlassSvg("straw", "Tall pilsner glass", "Pilsner");
  assert.ok(hazy.includes(beerHex.hazy) && hazy.includes("radialGradient"));
  assert.ok(clear.includes(beerHex.straw) && !clear.includes("radialGradient"));
  // Dark beers get a tan head, pale ones a white head.
  assert.ok(beerGlassSvg("black", "Nonic pint", "Stout").includes("#e8d2ae"));
});

test("art ids are unique per drawing and labels are escaped", () => {
  const ids = [
    beerGlassSvg("gold", "Nonic pint", "a"),
    beerGlassSvg("gold", "Nonic pint", "b"),
  ].map((s) => /clipPath id="([^"]+)"/.exec(s)![1]);
  assert.notEqual(ids[0], ids[1]);
  const svg = whiskyBottleSvg("amber", `A'bunadh <b>"x"</b> & co`);
  assert.ok(!svg.includes("<b>") && svg.includes("&#38; co"));
  assert.ok(svg.includes(whiskyHex.amber));
});

test("every glass in the style guide gets its intended shape", async () => {
  const { beerStyles } = await import("../src/data/knowledge.ts");
  // Only these glasses are meant to be drawn as a straight pint.
  const pints = new Set(["Nonic pint", "Nonic or dimpled pint", "Tulip pint"]);
  for (const s of beerStyles) {
    assert.ok(beerHex[s.colour], `${s.id}: no colour for ${s.colour}`);
    if (glassShape(s.glass) === "pint") assert.ok(pints.has(s.glass), `${s.id}: "${s.glass}" fell back to a pint`);
  }
});
