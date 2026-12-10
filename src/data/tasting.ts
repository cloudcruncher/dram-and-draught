// Tasting passport: drinks to taste (not venues to visit), guided paths and the data the
// recommender uses. Whisky bottles are widely sold core-range expressions; profiles are
// typical, 0-5, on the same axes as the region profiles. Beer list: see topBeers below.

import type { Region } from "./knowledge.ts";
import type { WhiskyColour } from "../lib/drinkArt";
import { beerStyles, whiskyCards, beerCards } from "./knowledge.ts";

/** 1 Starter, 2 Explorer, 3 Enthusiast */
export type Tier = 1 | 2 | 3;
export const tierNames: Record<Tier, string> = {
  1: "Starter",
  2: "Explorer",
  3: "Enthusiast",
};

export interface WhiskyProfile {
  smoke: number;
  fruit: number;
  sweet: number;
  spice: number;
  maritime: number;
  body: number;
}
export const whiskyAxes = [
  "smoke",
  "fruit",
  "sweet",
  "spice",
  "maritime",
  "body",
] as const;

/** Blends come from many distilleries, so they sit on the shelf as their own "region". */
export type ShelfRegion = Region | "Blended";
export const BLENDED_COLOUR = "#b0568a";
export type WhiskyKind = "Single malt" | "Blended malt" | "Blended Scotch";

export interface Bottle {
  id: string;
  name: string;
  /** The distillery, or for a blend the company that blends it */
  distillery: string;
  region: ShelfRegion;
  /** Defaults to single malt */
  kind?: WhiskyKind;
  /** A lesser-known bottle that punches above its fame */
  gem?: true;
  /** Map label when the distillery name would mislead or clash */
  short?: string;
  cask: string;
  /** Typical colour in the glass, for the drawn bottle. Caramel colouring (E150a) can shift it. */
  colour: WhiskyColour;
  tier: Tier;
  profile: WhiskyProfile;
  /** What to look for when you taste it */
  notice: string;
}

const p = (
  smoke: number,
  fruit: number,
  sweet: number,
  spice: number,
  maritime: number,
  body: number,
): WhiskyProfile => ({ smoke, fruit, sweet, spice, maritime, body });

export const bottles: Bottle[] = [
  // Speyside
  {
    id: "glenlivet-12",
    name: "The Glenlivet 12",
    distillery: "Glenlivet",
    region: "Speyside",
    cask: "American and European oak",
    colour: "gold",
    tier: 1,
    profile: p(0, 4, 4, 1, 0, 2),
    notice:
      "The Speyside baseline: pear, pineapple, vanilla. Use it as the yardstick for everything else.",
  },
  {
    id: "glenfiddich-12",
    name: "Glenfiddich 12",
    distillery: "Glenfiddich",
    region: "Speyside",
    cask: "Bourbon and sherry casks",
    colour: "gold",
    tier: 1,
    profile: p(0, 4, 3, 1, 0, 2),
    notice: "Fresh green apple and pear. Notice how light the body feels.",
  },
  {
    id: "balvenie-doublewood-12",
    name: "The Balvenie DoubleWood 12",
    distillery: "Balvenie",
    region: "Speyside",
    cask: "Bourbon cask, sherry cask finish",
    colour: "amber",
    tier: 1,
    profile: p(0, 3, 4, 2, 0, 3),
    notice:
      "Honey from the bourbon cask, then a layer of dried fruit and spice from the sherry finish.",
  },
  {
    id: "aberlour-12",
    name: "Aberlour 12 Double Cask",
    distillery: "Aberlour",
    region: "Speyside",
    cask: "Bourbon and sherry casks",
    colour: "amber",
    tier: 1,
    profile: p(0, 4, 4, 2, 0, 3),
    notice:
      "Red apple and toffee with a gentle sherried warmth. A soft first step into sherry casks.",
  },
  {
    id: "glenfarclas-15",
    name: "Glenfarclas 15",
    distillery: "Glenfarclas",
    region: "Speyside",
    cask: "Sherry casks",
    colour: "amber",
    tier: 2,
    profile: p(0, 4, 4, 3, 0, 4),
    notice:
      "Christmas cake: raisins, orange peel and nutty sherry. Compare it with Glenlivet 12.",
  },
  {
    id: "macallan-12-sherry",
    name: "The Macallan 12 Sherry Oak",
    distillery: "Macallan",
    region: "Speyside",
    cask: "Sherry-seasoned oak",
    colour: "deep",
    tier: 2,
    profile: p(0, 4, 4, 3, 0, 4),
    notice: "Dried fruit, ginger and wood spice. Rich, rounded and oily.",
  },
  {
    id: "cragganmore-12",
    name: "Cragganmore 12",
    distillery: "Cragganmore",
    region: "Speyside",
    cask: "Refill casks",
    colour: "gold",
    tier: 2,
    profile: p(1, 3, 3, 2, 0, 3),
    notice: "A complex Speysider with a whisper of smoke under honey and malt.",
  },
  {
    id: "benromach-10",
    name: "Benromach 10",
    distillery: "Benromach",
    region: "Speyside",
    cask: "Bourbon and sherry casks",
    colour: "amber",
    tier: 2,
    profile: p(2, 3, 3, 2, 0, 3),
    notice:
      "Old-style Speyside with light peat smoke. Proof that smoke is not only an Islay thing.",
  },
  // Highland
  {
    id: "glenmorangie-original",
    name: "Glenmorangie The Original",
    distillery: "Glenmorangie",
    region: "Highland",
    cask: "Ex-bourbon casks",
    colour: "pale",
    tier: 1,
    profile: p(0, 4, 4, 1, 0, 2),
    notice:
      "Orange, peach and vanilla from tall stills and bourbon oak. Pure ex-bourbon character.",
  },
  {
    id: "dalwhinnie-15",
    name: "Dalwhinnie 15",
    distillery: "Dalwhinnie",
    region: "Highland",
    cask: "Refill casks",
    colour: "gold",
    tier: 1,
    profile: p(1, 2, 4, 1, 0, 2),
    notice:
      "Heather honey, soft and gentle. A classic “first malt” for many people.",
  },
  {
    id: "aberfeldy-12",
    name: "Aberfeldy 12",
    distillery: "Aberfeldy",
    region: "Highland",
    cask: "Bourbon and sherry casks",
    colour: "gold",
    tier: 1,
    profile: p(0, 3, 5, 1, 0, 3),
    notice: "Heather honey and vanilla. Sweet and smooth.",
  },
  {
    id: "glendronach-12",
    name: "GlenDronach 12",
    distillery: "GlenDronach",
    region: "Highland",
    cask: "Pedro Ximénez and oloroso sherry casks",
    colour: "deep",
    tier: 2,
    profile: p(0, 4, 5, 3, 0, 4),
    notice:
      "Sherry bomb: raisins, fig, chocolate. Note the deep amber colour and how it coats the glass.",
  },
  {
    id: "oban-14",
    name: "Oban 14",
    distillery: "Oban",
    region: "Highland",
    cask: "Refill casks",
    colour: "amber",
    tier: 2,
    profile: p(1, 3, 3, 2, 2, 3),
    notice:
      "Between Highland and island: orange, honey, a little sea salt and smoke.",
  },
  {
    id: "clynelish-14",
    name: "Clynelish 14",
    distillery: "Clynelish",
    region: "Highland",
    cask: "Refill casks",
    colour: "gold",
    tier: 3,
    profile: p(1, 3, 3, 2, 2, 3),
    notice:
      "Waxy and coastal. That candle-wax texture is a famous house style: feel it on your tongue.",
  },
  {
    id: "old-pulteney-12",
    name: "Old Pulteney 12",
    distillery: "Pulteney",
    region: "Highland",
    cask: "Ex-bourbon casks",
    colour: "gold",
    tier: 2,
    profile: p(0, 3, 3, 2, 3, 2),
    notice:
      "“The maritime malt”: look for brine and sea air without peat smoke.",
  },
  // Lowland
  {
    id: "auchentoshan-american-oak",
    name: "Auchentoshan American Oak",
    distillery: "Auchentoshan",
    region: "Lowland",
    cask: "First-fill bourbon casks",
    colour: "pale",
    tier: 1,
    profile: p(0, 3, 4, 1, 0, 1),
    notice: "Triple distilled, so very light: vanilla, citrus, coconut.",
  },
  {
    id: "glenkinchie-12",
    name: "Glenkinchie 12",
    distillery: "Glenkinchie",
    region: "Lowland",
    cask: "Refill casks",
    colour: "gold",
    tier: 1,
    profile: p(0, 3, 3, 1, 0, 1),
    notice: "Grassy, floral and delicate. A good aperitif dram.",
  },
  // Islands
  {
    id: "arran-10",
    name: "Arran 10",
    distillery: "Arran",
    region: "Islands",
    cask: "Bourbon and sherry casks",
    colour: "pale",
    tier: 1,
    profile: p(0, 4, 3, 2, 1, 2),
    notice: "Citrus and apple, unpeated. Islands are not all smoky.",
  },
  {
    id: "highland-park-12",
    name: "Highland Park 12",
    distillery: "Highland Park",
    region: "Islands",
    cask: "Sherry-seasoned oak",
    colour: "amber",
    tier: 1,
    profile: p(2, 3, 4, 2, 1, 3),
    notice:
      "Heather honey wrapped in soft, sweet Orkney peat smoke. The best first step into smoke.",
  },
  {
    id: "talisker-10",
    name: "Talisker 10",
    distillery: "Talisker",
    region: "Islands",
    cask: "Refill casks",
    colour: "amber",
    tier: 2,
    profile: p(3, 2, 2, 4, 4, 3),
    notice:
      "Pepper on the tongue, sea spray and smoke. The chilli-like kick on the finish is Talisker’s signature.",
  },
  {
    id: "jura-10",
    name: "Jura 10",
    distillery: "Jura",
    region: "Islands",
    cask: "Bourbon cask, sherry finish",
    colour: "amber",
    tier: 1,
    profile: p(1, 3, 4, 1, 1, 2),
    notice: "Sweet and gently smoky; an easy island dram.",
  },
  // Islay
  {
    id: "bunnahabhain-12",
    name: "Bunnahabhain 12",
    distillery: "Bunnahabhain",
    region: "Islay",
    cask: "Bourbon and sherry casks",
    colour: "amber",
    tier: 2,
    profile: p(0, 4, 4, 2, 3, 4),
    notice:
      "Unpeated Islay: nutty, sherried and salty. Shows the island’s sea air without the smoke.",
  },
  {
    id: "classic-laddie",
    name: "Bruichladdich The Classic Laddie",
    distillery: "Bruichladdich",
    region: "Islay",
    cask: "Mainly American oak",
    colour: "pale",
    tier: 2,
    profile: p(0, 4, 3, 1, 3, 2),
    notice: "Unpeated, floral and coastal: Islay without smoke.",
  },
  {
    id: "bowmore-12",
    name: "Bowmore 12",
    distillery: "Bowmore",
    region: "Islay",
    cask: "Bourbon and sherry casks",
    colour: "amber",
    tier: 2,
    profile: p(3, 3, 3, 1, 3, 3),
    notice:
      "Medium peat with tropical fruit and dark chocolate. Smoke and fruit side by side.",
  },
  {
    id: "caol-ila-12",
    name: "Caol Ila 12",
    distillery: "Caol Ila",
    region: "Islay",
    cask: "Refill casks",
    colour: "pale",
    tier: 2,
    profile: p(4, 2, 2, 2, 4, 2),
    notice:
      "Clean, oily, coastal smoke with lemon. Smoky but light on its feet.",
  },
  {
    id: "kilchoman-machir-bay",
    name: "Kilchoman Machir Bay",
    distillery: "Kilchoman",
    region: "Islay",
    cask: "Bourbon casks, sherry finish",
    colour: "pale",
    tier: 2,
    profile: p(4, 3, 3, 2, 3, 2),
    notice: "A young farm distillery’s smoke: citrus, vanilla and bonfire.",
  },
  {
    id: "laphroaig-10",
    name: "Laphroaig 10",
    distillery: "Laphroaig",
    region: "Islay",
    cask: "Ex-bourbon casks",
    colour: "gold",
    tier: 2,
    profile: p(5, 1, 2, 2, 5, 4),
    notice:
      "Iodine, seaweed, TCP and tar. Love it or hate it: either is a valid result.",
  },
  {
    id: "ardbeg-10",
    name: "Ardbeg Ten",
    distillery: "Ardbeg",
    region: "Islay",
    cask: "Ex-bourbon casks",
    colour: "pale",
    tier: 3,
    profile: p(5, 3, 3, 3, 4, 3),
    notice: "Huge smoke, but look under it for lemon, espresso and sweetness.",
  },
  {
    id: "lagavulin-16",
    name: "Lagavulin 16",
    distillery: "Lagavulin",
    region: "Islay",
    cask: "Ex-bourbon and sherry casks",
    colour: "deep",
    tier: 3,
    profile: p(5, 3, 3, 2, 4, 5),
    notice:
      "Slow, rich and deep: peat, dried fruit and a very long finish. Take your time.",
  },
  // Campbeltown
  {
    id: "glen-scotia-double-cask",
    name: "Glen Scotia Double Cask",
    distillery: "Glen Scotia",
    region: "Campbeltown",
    cask: "Bourbon cask, PX sherry finish",
    colour: "amber",
    tier: 2,
    profile: p(1, 3, 4, 2, 2, 3),
    notice:
      "Toffee and dried fruit with a whiff of the sea. A gentle Campbeltown starter.",
  },
  {
    id: "springbank-10",
    name: "Springbank 10",
    distillery: "Springbank",
    region: "Campbeltown",
    cask: "Bourbon and sherry casks",
    colour: "gold",
    tier: 3,
    profile: p(2, 3, 2, 3, 3, 4),
    notice:
      "Oily, salty, lightly smoky and a bit funky: enthusiasts call it the “Springbank funk”.",
  },
  {
    id: "kilkerran-12",
    name: "Kilkerran 12",
    distillery: "Glengyle",
    region: "Campbeltown",
    cask: "Bourbon and sherry casks",
    colour: "gold",
    tier: 3,
    profile: p(2, 3, 3, 2, 3, 3),
    notice: "Waxy citrus with a touch of smoke and brine.",
  },
  // Cask strength
  {
    id: "aberlour-abunadh",
    name: "Aberlour A’bunadh",
    distillery: "Aberlour",
    region: "Speyside",
    cask: "Oloroso sherry butts, cask strength",
    colour: "mahogany",
    tier: 3,
    profile: p(0, 4, 4, 4, 0, 5),
    notice:
      "Cask strength, around 60%. Taste it neat, then add water a few drops at a time and note how it changes.",
  },
  // Hidden gems: single malts with less fame than flavour
  {
    id: "craigellachie-13",
    name: "Craigellachie 13",
    distillery: "Craigellachie",
    region: "Speyside",
    cask: "Mostly refill American oak",
    colour: "gold",
    tier: 2,
    gem: true,
    profile: p(1, 3, 2, 3, 0, 4),
    notice:
      "Not a typical Speysider: worm-tub condensers make it meaty, oily and a little sulphury, with pineapple and malt underneath. Taste it next to Glenlivet 12.",
  },
  {
    id: "mortlach-12",
    name: "Mortlach 12 The Wee Witchie",
    distillery: "Mortlach",
    region: "Speyside",
    cask: "European and American oak",
    colour: "amber",
    tier: 2,
    gem: true,
    profile: p(0, 3, 3, 3, 0, 5),
    notice:
      "“The Beast of Dufftown”: a heavy, savoury Speysider with dark chocolate, cherry jam and a meaty weight. The name comes from its smallest still.",
  },
  {
    id: "ben-nevis-10",
    name: "Ben Nevis 10",
    distillery: "Ben Nevis",
    region: "Highland",
    cask: "Bourbon and sherry casks",
    colour: "gold",
    tier: 2,
    gem: true,
    profile: p(1, 4, 3, 3, 0, 4),
    notice:
      "Waxy, fruity and big-boned, with a faint old-style smokiness. A favourite among whisky geeks that few casual drinkers have met.",
  },
  {
    id: "glen-garioch-12",
    name: "Glen Garioch 12",
    distillery: "Glen Garioch",
    region: "Highland",
    cask: "Bourbon and sherry casks",
    colour: "amber",
    tier: 2,
    gem: true,
    profile: p(0, 3, 3, 3, 0, 4),
    notice:
      "Bottled strong and without chill filtering: malty, buttery, with baked apple and a spicy bite. Try a drop of water.",
  },
  {
    id: "deanston-12",
    name: "Deanston 12",
    distillery: "Deanston",
    region: "Highland",
    cask: "Bourbon casks",
    colour: "gold",
    tier: 1,
    gem: true,
    profile: p(0, 3, 4, 2, 0, 3),
    notice:
      "Honey, malt and a waxy, almost creamy texture, from a distillery in an old cotton mill. Great value and easy to like.",
  },
  {
    id: "ledaig-10",
    short: "Ledaig 10",
    name: "Ledaig 10",
    distillery: "Tobermory",
    region: "Islands",
    cask: "Bourbon casks",
    colour: "pale",
    tier: 3,
    gem: true,
    profile: p(4, 2, 2, 3, 3, 4),
    notice:
      "The peated malt from Tobermory on Mull: earthy, briny smoke that is wilder than Islay. Compare it with Caol Ila 12.",
  },
  // Blends: Scotch made from many distilleries
  {
    id: "jw-black-12",
    short: "JW Black 12",
    name: "Johnnie Walker Black Label 12",
    distillery: "Johnnie Walker",
    region: "Blended",
    kind: "Blended Scotch",
    cask: "Mostly American oak, some sherry casks",
    colour: "amber",
    tier: 1,
    profile: p(2, 3, 3, 2, 1, 3),
    notice:
      "The benchmark blend: soft vanilla and toffee from grain whisky, dried fruit from malt, and a wisp of smoke on the finish.",
  },
  {
    id: "jw-green-15",
    short: "JW Green 15",
    name: "Johnnie Walker Green Label 15",
    distillery: "Johnnie Walker",
    region: "Blended",
    kind: "Blended malt",
    cask: "Mixed casks",
    colour: "amber",
    tier: 2,
    profile: p(2, 3, 3, 3, 2, 3),
    notice:
      "All malt, no grain. Built around Talisker, Caol Ila, Linkwood and Cragganmore: see if you can pick out the pepper, the smoke, the flowers and the malt.",
  },
  {
    id: "chivas-12",
    short: "Chivas 12",
    name: "Chivas Regal 12",
    distillery: "Chivas Brothers",
    region: "Blended",
    kind: "Blended Scotch",
    cask: "Mixed casks",
    colour: "gold",
    tier: 1,
    profile: p(0, 3, 4, 1, 0, 2),
    notice:
      "Honey, ripe apple and vanilla with a Speyside heart. Smooth and round: the classic easy blend.",
  },
  {
    id: "monkey-shoulder",
    short: "Monkey Shoulder",
    name: "Monkey Shoulder",
    distillery: "William Grant & Sons",
    region: "Blended",
    kind: "Blended malt",
    cask: "First-fill bourbon casks",
    colour: "gold",
    tier: 1,
    profile: p(0, 3, 4, 2, 0, 2),
    notice:
      "Speyside malts married together: vanilla, orange and honey. Made for mixing, but good neat too.",
  },
  {
    id: "naked-malt",
    short: "Naked Malt",
    name: "Naked Malt",
    distillery: "Ian Macleod",
    region: "Blended",
    kind: "Blended malt",
    cask: "First-fill sherry casks",
    colour: "amber",
    tier: 1,
    profile: p(0, 4, 4, 2, 0, 3),
    notice:
      "Sherry-cask richness at a friendly price: raisins, toffee and orange. Compare it with Aberlour 12.",
  },
  {
    id: "compass-box-artists-blend",
    short: "Artist’s Blend",
    name: "Compass Box Artist’s Blend",
    distillery: "Compass Box",
    region: "Blended",
    kind: "Blended Scotch",
    cask: "First-fill American oak, sherry and French oak",
    colour: "pale",
    tier: 1,
    profile: p(0, 3, 4, 1, 0, 2),
    notice:
      "Proof that a blend can be crafted, not just cheap: bright vanilla, pear and lemon, with grain whisky doing the heavy lifting.",
  },
  {
    id: "compass-box-orchard-house",
    short: "Orchard House",
    name: "Compass Box Orchard House",
    distillery: "Compass Box",
    region: "Blended",
    kind: "Blended malt",
    cask: "American oak",
    colour: "pale",
    tier: 2,
    profile: p(0, 5, 3, 1, 0, 2),
    notice:
      "A basket of fruit: crisp apple, pear and apricot. Built to show off fruity malts.",
  },
  {
    id: "compass-box-spice-tree",
    short: "Spice Tree",
    name: "Compass Box The Spice Tree",
    distillery: "Compass Box",
    region: "Blended",
    kind: "Blended malt",
    cask: "Casks fitted with toasted French oak heads",
    colour: "amber",
    tier: 2,
    profile: p(0, 3, 3, 4, 0, 4),
    notice:
      "Clove, cinnamon and ginger over honeyed Highland malt. The spice comes from toasted French oak, not from anything added.",
  },
  {
    id: "compass-box-peat-monster",
    short: "Peat Monster",
    name: "Compass Box The Peat Monster",
    distillery: "Compass Box",
    region: "Blended",
    kind: "Blended malt",
    cask: "American oak",
    colour: "pale",
    tier: 3,
    profile: p(5, 2, 2, 2, 3, 4),
    notice:
      "Islay smoke softened by richer Highland malt. If Ardbeg feels too wild, start here.",
  },
];

// ---------------------------------------------------------------- beer
// Top 50 UK Beers 2026, as voted by drinkers and an expert panel at wearebeer.com.
// Style, ABV and town checked against brewery or retailer pages; null where not verified.

export const TOP_BEERS_SOURCE = {
  name: "We Are Beer: Top 50 UK Beers 2026",
  url: "https://wearebeer.com/top-50-uk-beers/",
};

export interface TopBeer {
  rank: number;
  id: string;
  name: string;
  brewery: string;
  /** Short style label, as the brewery describes it */
  style: string;
  /** Closest style in the style guide, for profiles and recommendations */
  styleId: string;
  abv: number | null;
  town: string | null;
  tier: Tier;
}

export const topBeers: TopBeer[] = [
  { rank: 1, id: "deya-steady-rolling-man", name: "Steady Rolling Man", brewery: "Deya", style: "Hazy pale ale", styleId: 'neipa', abv: 5.2, town: "Cheltenham", tier: 2 },
  { rank: 2, id: "five-points-best", name: "Best", brewery: "Five Points", style: "Best bitter", styleId: 'bitter', abv: 4.1, town: "Hackney, London", tier: 1 },
  { rank: 3, id: "thornbridge-jaipur", name: "Jaipur", brewery: "Thornbridge", style: "IPA", styleId: 'ipa', abv: 5.9, town: "Bakewell", tier: 2 },
  { rank: 4, id: "pretty-decent-beer-co-i-could-get-better-at-t-sco-for-a-quid", name: "I Could Get Better At T*sco For A Quid", brewery: "Pretty Decent Beer Co", style: "Session pale ale", styleId: 'pale-ale', abv: 4.5, town: "London", tier: 1 },
  { rank: 5, id: "anspach-hobday-london-black", name: "London Black", brewery: "Anspach & Hobday", style: "Nitro porter", styleId: 'porter', abv: 4.4, town: "Croydon, London", tier: 2 },
  { rank: 6, id: "titanic-plum-porter", name: "Plum Porter", brewery: "Titanic", style: "Fruit porter", styleId: 'porter', abv: 4.9, town: "Stoke-on-Trent", tier: 2 },
  { rank: 7, id: "pillars-pilsner", name: "Pilsner", brewery: "Pillars", style: "Pilsner", styleId: 'pilsner', abv: 4.0, town: "Walthamstow, London", tier: 1 },
  { rank: 8, id: "verdant-lightbulb", name: "Lightbulb", brewery: "Verdant", style: "Extra pale ale", styleId: 'pale-ale', abv: 4.5, town: "Falmouth", tier: 1 },
  { rank: 9, id: "timothy-taylor-landlord", name: "Landlord", brewery: "Timothy Taylor", style: "Best bitter", styleId: 'bitter', abv: 4.3, town: "Keighley", tier: 1 },
  { rank: 10, id: "saint-monday-american-pale-ale", name: "American Pale Ale", brewery: "Saint Monday", style: "Gluten-free pale ale", styleId: 'pale-ale', abv: 5.2, town: null, tier: 2 },
  { rank: 11, id: "beak-parade", name: "Parade", brewery: "Beak", style: "IPA", styleId: 'ipa', abv: 6.0, town: "Lewes", tier: 2 },
  { rank: 12, id: "verdant-even-sharks-need-water", name: "Even Sharks Need Water", brewery: "Verdant", style: "Hazy IPA", styleId: 'neipa', abv: 6.5, town: "Falmouth", tier: 3 },
  { rank: 13, id: "double-barrelled-kitchen-disco", name: "Kitchen Disco", brewery: "Double-Barrelled", style: "Hazy IPA", styleId: 'neipa', abv: null, town: "Reading", tier: 3 },
  { rank: 14, id: "duration-turtles-all-the-way-down", name: "Turtles All The Way Down", brewery: "Duration", style: "American pale ale", styleId: 'pale-ale', abv: 5.5, town: null, tier: 2 },
  { rank: 15, id: "st-austell-proper-job", name: "Proper Job", brewery: "St Austell", style: "IPA", styleId: 'ipa', abv: 5.5, town: "St Austell", tier: 2 },
  { rank: 16, id: "vault-city-iron-brew-sour", name: "Iron Brew Sour", brewery: "Vault City", style: "Fruit sour", styleId: 'sour', abv: 5.5, town: "Edinburgh", tier: 3 },
  { rank: 17, id: "mad-squirrel-sumo", name: "Sumo", brewery: "Mad Squirrel", style: "American pale ale", styleId: 'pale-ale', abv: 4.7, town: "Hertfordshire", tier: 2 },
  { rank: 18, id: "siren-lumina", name: "Lumina", brewery: "Siren", style: "Session pale ale", styleId: 'pale-ale', abv: 4.2, town: "Finchampstead", tier: 1 },
  { rank: 19, id: "tiny-rebel-clwb-tropica", name: "Clwb Tropica", brewery: "Tiny Rebel", style: "Tropical IPA", styleId: 'ipa', abv: 5.0, town: "Newport", tier: 2 },
  { rank: 20, id: "brixton-atlantic-apa", name: "Atlantic APA", brewery: "Brixton", style: "American pale ale", styleId: 'pale-ale', abv: 5.4, town: "Brixton, London", tier: 2 },
  { rank: 21, id: "left-handed-giant-sicilian-lemonade-radler", name: "Sicilian Lemonade Radler", brewery: "Left Handed Giant", style: "Radler (beer and lemonade)", styleId: 'helles', abv: 2.5, town: "Bristol", tier: 1 },
  { rank: 22, id: "attic-intuition", name: "Intuition", brewery: "Attic", style: "Pale ale", styleId: 'pale-ale', abv: 4.4, town: "Birmingham", tier: 1 },
  { rank: 23, id: "theakston-old-peculier", name: "Old Peculier", brewery: "Theakston", style: "Old ale", styleId: 'esb', abv: 5.6, town: "Masham", tier: 3 },
  { rank: 24, id: "track-sonoma", name: "Sonoma", brewery: "Track", style: "Session pale ale", styleId: 'pale-ale', abv: 3.8, town: "Manchester", tier: 1 },
  { rank: 25, id: "jubel-peach", name: "Peach", brewery: "Jubel", style: "Fruit lager", styleId: 'helles', abv: 4.0, town: "London", tier: 1 },
  { rank: 26, id: "polly-s-floret", name: "Floret", brewery: "Polly's", style: "Extra pale ale", styleId: 'pale-ale', abv: 4.2, town: "Mold", tier: 2 },
  { rank: 27, id: "northern-monk-faith", name: "Faith", brewery: "Northern Monk", style: "Hazy pale ale", styleId: 'neipa', abv: 5.0, town: "Leeds", tier: 2 },
  { rank: 28, id: "deya-boost", name: "Boost", brewery: "Deya", style: "Session pale ale", styleId: 'pale-ale', abv: 4.0, town: "Cheltenham", tier: 1 },
  { rank: 29, id: "camden-town-camden-hells", name: "Camden Hells", brewery: "Camden Town", style: "Helles lager", styleId: 'helles', abv: 4.6, town: "London", tier: 1 },
  { rank: 30, id: "wiper-and-true-kaleidoscope", name: "Kaleidoscope", brewery: "Wiper and True", style: "American pale ale", styleId: 'pale-ale', abv: 4.2, town: "Bristol", tier: 1 },
  { rank: 31, id: "kirkstall-three-swords", name: "Three Swords", brewery: "Kirkstall", style: "Extra pale ale", styleId: 'pale-ale', abv: 4.5, town: "Leeds", tier: 1 },
  { rank: 32, id: "burning-sky-aurora", name: "Aurora", brewery: "Burning Sky", style: "Pale ale", styleId: 'pale-ale', abv: 5.6, town: "Firle, Sussex", tier: 2 },
  { rank: 33, id: "elusive-oregon-trail", name: "Oregon Trail", brewery: "Elusive", style: "West Coast IPA", styleId: 'ipa', abv: 5.8, town: "Finchampstead", tier: 3 },
  { rank: 34, id: "oakham-citra", name: "Citra", brewery: "Oakham", style: "Session IPA", styleId: 'pale-ale', abv: 4.6, town: "Peterborough", tier: 1 },
  { rank: 35, id: "lucky-saint-lager", name: "Lager", brewery: "Lucky Saint", style: "Alcohol-free lager", styleId: 'helles', abv: 0.5, town: null, tier: 1 },
  { rank: 36, id: "kernel-table-beer", name: "Table Beer", brewery: "Kernel", style: "Table beer", styleId: 'table', abv: 3.0, town: "Bermondsey, London", tier: 1 },
  { rank: 37, id: "harbour-helles-lager", name: "Helles Lager", brewery: "Harbour", style: "Helles", styleId: 'helles', abv: 4.3, town: "Cornwall", tier: 1 },
  { rank: 38, id: "tap-social-movement-time-better-spent", name: "Time Better Spent", brewery: "Tap Social Movement", style: "Juicy IPA", styleId: 'neipa', abv: 5.1, town: "Oxford", tier: 2 },
  { rank: 39, id: "brewpoint-foghorn", name: "Foghorn", brewery: "Brewpoint", style: "Session IPA", styleId: 'pale-ale', abv: 4.3, town: "Bedfordshire", tier: 1 },
  { rank: 40, id: "new-bristol-bristol-lager", name: "Bristol Lager", brewery: "New Bristol", style: "Lager", styleId: 'helles', abv: 4.6, town: "Bristol", tier: 1 },
  { rank: 41, id: "woodforde-s-wherry", name: "Wherry", brewery: "Woodforde's", style: "Session bitter", styleId: 'bitter', abv: 3.8, town: "Norfolk", tier: 1 },
  { rank: 42, id: "brew-york-juice-forsyth", name: "Juice Forsyth", brewery: "Brew York", style: "Tropical IPA", styleId: 'neipa', abv: 5.0, town: "York", tier: 2 },
  { rank: 43, id: "harvey-s-sussex-best", name: "Sussex Best", brewery: "Harvey's", style: "Best bitter", styleId: 'bitter', abv: 4.0, town: "Lewes", tier: 1 },
  { rank: 44, id: "lost-grounded-keller-pils", name: "Keller Pils", brewery: "Lost & Grounded", style: "Unfiltered pilsner", styleId: 'pilsner', abv: 4.8, town: "Bristol", tier: 2 },
  { rank: 45, id: "signature-brew-roadie", name: "Roadie", brewery: "Signature Brew", style: "Session IPA", styleId: 'pale-ale', abv: 4.3, town: "London", tier: 1 },
  { rank: 46, id: "braybrooke-helles", name: "Helles", brewery: "Braybrooke", style: "Helles", styleId: 'helles', abv: 4.2, town: null, tier: 1 },
  { rank: 47, id: "utopian-premium-british-lager", name: "Premium British Lager", brewery: "Utopian", style: "Helles-style lager", styleId: 'helles', abv: 4.7, town: "Crediton, Devon", tier: 1 },
  { rank: 48, id: "hackney-church-halo", name: "Halo", brewery: "Hackney Church", style: "Helles", styleId: 'helles', abv: 5.1, town: "Hackney, London", tier: 1 },
  { rank: 49, id: "arbor-mosaic-gf-pale-ale", name: "Mosaic GF Pale Ale", brewery: "Arbor", style: "Gluten-free session pale ale", styleId: 'pale-ale', abv: 4.0, town: "Bristol", tier: 1 },
  { rank: 50, id: "abbeydale-heathen", name: "Heathen", brewery: "Abbeydale", style: "Session pale ale", styleId: 'pale-ale', abv: 4.1, town: "Sheffield", tier: 1 },
];

// ---------------------------------------------------------------- guided paths

export interface Step {
  title: string;
  /** Any one of these counts as done */
  ids: string[];
  why: string;
  cards: string[];
}

export interface Journey {
  id: string;
  drink: "whisky" | "beer";
  tier: Tier;
  icon: string;
  name: string;
  summary: string;
  steps: Step[];
}

export const journeys: Journey[] = [
  {
    id: "w-first",
    drink: "whisky",
    tier: 1,
    icon: "🥃",
    name: "Your first six drams",
    summary:
      "From soft and fruity to full smoke, one step at a time. Each step adds one new idea.",
    steps: [
      {
        title: "The baseline: light and fruity",
        ids: ["glenlivet-12", "glenfiddich-12", "glenmorangie-original"],
        why: "Learn what malt and bourbon oak taste like on their own: fruit, honey, vanilla.",
        cards: ["w-nose", "w-bourbon"],
      },
      {
        title: "Even lighter: the Lowlands",
        ids: ["auchentoshan-american-oak", "glenkinchie-12"],
        why: "Lowland malts show how distillation alone changes the weight of a spirit.",
        cards: ["w-making"],
      },
      {
        title: "Add a sherry cask",
        ids: ["aberlour-12", "balvenie-doublewood-12"],
        why: "Same fruit, plus dried fruit and spice from European oak. Your first cask comparison.",
        cards: ["w-sherry", "w-finish"],
      },
      {
        title: "A whisper of smoke",
        ids: ["highland-park-12", "jura-10", "dalwhinnie-15"],
        why: "Gentle, sweet peat smoke wrapped in honey. Notice where the smoke sits: nose, tongue or finish?",
        cards: ["w-peat"],
      },
      {
        title: "Sea air and pepper",
        ids: ["talisker-10", "old-pulteney-12"],
        why: "Maritime character: salt, brine and a peppery kick.",
        cards: ["w-water"],
      },
      {
        title: "Full Islay peat",
        ids: ["laphroaig-10", "ardbeg-10", "caol-ila-12"],
        why: "The deep end. Add a drop of water and look for the sweetness under the smoke.",
        cards: ["w-ppm"],
      },
    ],
  },
  {
    id: "w-regions",
    drink: "whisky",
    tier: 2,
    icon: "🗺️",
    name: "Six regions, six drams",
    summary:
      "Taste one dram from every region and place each on the map by taste.",
    steps: [
      {
        title: "Speyside",
        ids: [
          "glenfarclas-15",
          "cragganmore-12",
          "glenlivet-12",
          "glenfiddich-12",
          "aberlour-12",
          "macallan-12-sherry",
          "balvenie-doublewood-12",
          "benromach-10",
        ],
        why: "Orchard fruit, honey or sherry richness.",
        cards: [],
      },
      {
        title: "Highland",
        ids: [
          "oban-14",
          "glendronach-12",
          "clynelish-14",
          "glenmorangie-original",
          "dalwhinnie-15",
          "aberfeldy-12",
          "old-pulteney-12",
        ],
        why: "The widest range: try a coastal one if you started with a sweet one.",
        cards: [],
      },
      {
        title: "Lowland",
        ids: ["glenkinchie-12", "auchentoshan-american-oak"],
        why: "Light, grassy, floral.",
        cards: [],
      },
      {
        title: "Islands",
        ids: ["talisker-10", "highland-park-12", "arran-10", "jura-10"],
        why: "Every island is different: Skye pepper, Orkney heather, Arran fruit.",
        cards: ["w-peat-terroir"],
      },
      {
        title: "Islay",
        ids: [
          "bowmore-12",
          "caol-ila-12",
          "laphroaig-10",
          "ardbeg-10",
          "lagavulin-16",
          "kilchoman-machir-bay",
          "bunnahabhain-12",
          "classic-laddie",
        ],
        why: "Peat and sea, or the unpeated exceptions.",
        cards: [],
      },
      {
        title: "Campbeltown",
        ids: ["glen-scotia-double-cask", "springbank-10", "kilkerran-12"],
        why: "The smallest region: oily, salty, a little funky.",
        cards: [],
      },
    ],
  },
  {
    id: "w-peat",
    drink: "whisky",
    tier: 3,
    icon: "🔥",
    name: "The peat ladder",
    summary:
      "Climb from no smoke to maximum smoke and learn what peat really does.",
    steps: [
      {
        title: "Islay without smoke",
        ids: ["bunnahabhain-12", "classic-laddie"],
        why: "The control: Islay sea air with no peat.",
        cards: ["w-peat"],
      },
      {
        title: "Heather smoke",
        ids: ["highland-park-12"],
        why: "Orkney peat is mostly heather: floral, sweet smoke.",
        cards: ["w-peat-terroir"],
      },
      {
        title: "Medium peat with fruit",
        ids: ["bowmore-12", "benromach-10"],
        why: "Smoke balanced with fruit.",
        cards: [],
      },
      {
        title: "Clean coastal smoke",
        ids: ["caol-ila-12", "kilchoman-machir-bay"],
        why: "Smoky but light and oily.",
        cards: ["w-ppm"],
      },
      {
        title: "Medicinal smoke",
        ids: ["laphroaig-10"],
        why: "Iodine and seaweed from Islay peat.",
        cards: [],
      },
      {
        title: "Big, rich smoke",
        ids: ["lagavulin-16", "ardbeg-10"],
        why: "Peat plus age or complexity. Compare with where you started.",
        cards: ["w-older"],
      },
    ],
  },
  {
    id: "w-blends",
    drink: "whisky",
    tier: 1,
    icon: "🎨",
    name: "The blender’s art",
    summary:
      "Most Scotch sold is blended. Taste how blenders build flavour from many distilleries.",
    steps: [
      {
        title: "A classic blended Scotch",
        ids: ["jw-black-12", "chivas-12"],
        why: "Malt and grain whisky together: soft, round and built to taste the same every year.",
        cards: ["w-categories", "w-blending"],
      },
      {
        title: "A craft blend",
        ids: ["compass-box-artists-blend"],
        why: "Same idea, smaller batches and fussier casks. Notice how much grain whisky brings.",
        cards: ["w-compass-box"],
      },
      {
        title: "All malt, no grain",
        ids: ["monkey-shoulder", "naked-malt", "compass-box-orchard-house"],
        why: "A blended malt mixes single malts only: fuller than a blend, more rounded than one distillery.",
        cards: ["w-label-single"],
      },
      {
        title: "Spot the parts",
        ids: ["jw-green-15"],
        why: "Four named malts in one glass. Taste Talisker or Caol Ila first, then hunt for them here.",
        cards: [],
      },
      {
        title: "Blended with a twist",
        ids: ["compass-box-spice-tree", "compass-box-peat-monster"],
        why: "A blend can be bold: oak spice or Islay smoke, balanced by the other malts.",
        cards: ["w-compass-box"],
      },
    ],
  },
  {
    id: "w-gems",
    drink: "whisky",
    tier: 2,
    icon: "💎",
    name: "Hidden gems",
    summary:
      "Distilleries that mostly feed blends, or simply stay quiet. Big flavour, smaller names.",
    steps: [
      {
        title: "Meaty Speyside",
        ids: ["craigellachie-13", "mortlach-12"],
        why: "Worm tubs and odd stills make Speyside heavy and savoury. Compare with Glenlivet 12.",
        cards: ["w-worm-tubs"],
      },
      {
        title: "Big, old-style Highland malt",
        ids: ["ben-nevis-10", "glen-garioch-12"],
        why: "Waxy fruit from Ben Nevis, malt and spice from Glen Garioch: both bottled with plenty of body.",
        cards: ["w-chill"],
      },
      {
        title: "Easy-going value",
        ids: ["deanston-12"],
        why: "Honeyed and creamy, from an old cotton mill. A gem for the price.",
        cards: [],
      },
      {
        title: "Island smoke off the beaten track",
        ids: ["ledaig-10"],
        why: "Peat from Mull, not Islay: earthier and wilder.",
        cards: ["w-peat-elsewhere"],
      },
    ],
  },
  {
    id: "w-casks",
    drink: "whisky",
    tier: 3,
    icon: "🛢️",
    name: "Cask lab",
    summary:
      "Most of a whisky’s flavour comes from the cask. Taste the difference oak makes.",
    steps: [
      {
        title: "Pure ex-bourbon",
        ids: ["glenmorangie-original", "auchentoshan-american-oak"],
        why: "American oak: vanilla, coconut, citrus.",
        cards: ["w-bourbon"],
      },
      {
        title: "A sherry finish",
        ids: ["balvenie-doublewood-12", "jura-10", "glen-scotia-double-cask"],
        why: "A few months in a second cask adds a layer on top.",
        cards: ["w-finish"],
      },
      {
        title: "Full sherry maturation",
        ids: ["macallan-12-sherry", "glenfarclas-15"],
        why: "Years in sherry oak rebuild the whole whisky.",
        cards: ["w-sherry"],
      },
      {
        title: "The sherry bomb",
        ids: ["glendronach-12"],
        why: "Pedro Ximénez casks push it to dark, sticky fruit.",
        cards: ["w-colour"],
      },
      {
        title: "Cask strength",
        ids: ["aberlour-abunadh"],
        why: "Straight from the cask. Practise adding water.",
        cards: ["w-cs", "w-water"],
      },
    ],
  },
  { id: 'b-first', drink: 'beer', tier: 1, icon: '🍺', name: 'Your first six pints',
    summary: 'A tour of the main beer families, all from the UK Top 50, from crisp lager to dark porter.',
    steps: [
      { title: 'Clean and crisp: helles lager', ids: ['camden-town-camden-hells', 'hackney-church-halo', 'harbour-helles-lager', 'new-bristol-bristol-lager', 'braybrooke-helles', 'utopian-premium-british-lager'], why: 'Soft bread and honey malt with gentle hops. Your baseline.', cards: ['b-four', 'b-ale-lager'] },
      { title: 'More hop bite: pilsner', ids: ['pillars-pilsner', 'lost-grounded-keller-pils'], why: 'Still a lager, but with a firmer, spicy, bitter finish. Compare it with the helles.', cards: ['b-numbers'] },
      { title: 'Into ale: a session pale', ids: ['track-sonoma', 'siren-lumina', 'oakham-citra', 'deya-boost', 'kernel-table-beer'], why: 'Ale yeast adds fruit; new-world hops add citrus and tropical aroma.', cards: ['b-hops-new'] },
      { title: 'The British pub classic: best bitter', ids: ['timothy-taylor-landlord', 'harvey-s-sussex-best', 'five-points-best', 'woodforde-s-wherry'], why: 'Try it on cask from a handpump: cooler than room temperature, gently sparkling, biscuity.', cards: ['b-cask', 'b-hops-uk'] },
      { title: 'Turn it up: IPA', ids: ['thornbridge-jaipur', 'st-austell-proper-job', 'beak-parade'], why: 'Stronger and much hoppier. Notice how the bitterness lingers.', cards: ['b-fresh'] },
      { title: 'Go dark: porter', ids: ['anspach-hobday-london-black', 'titanic-plum-porter'], why: 'Roasted malt gives chocolate and coffee. Dark does not have to mean heavy or strong.', cards: ['b-flood'] },
    ] },
  { id: 'b-london', drink: 'beer', tier: 1, icon: '🏙️', name: 'London locals',
    summary: 'The London-brewed beers in the UK Top 50. Pair them with taproom stamps on the beer map.',
    steps: [
      { title: 'East London lager', ids: ['pillars-pilsner', 'hackney-church-halo'], why: 'Walthamstow pils or Hackney helles.', cards: [] },
      { title: 'Camden’s flagship', ids: ['camden-town-camden-hells'], why: 'The lager that put Camden Town Brewery on London bars.', cards: [] },
      { title: 'Bermondsey table beer', ids: ['kernel-table-beer'], why: 'Light, hoppy, about 3%: the beer that started the Beer Mile story.', cards: ['b-mile'] },
      { title: 'Hackney cask bitter', ids: ['five-points-best'], why: 'A modern London take on the classic best bitter.', cards: ['b-cask'] },
      { title: 'South London pale', ids: ['brixton-atlantic-apa', 'pretty-decent-beer-co-i-could-get-better-at-t-sco-for-a-quid', 'signature-brew-roadie'], why: 'Citrus and pine from US hops.', cards: [] },
      { title: 'London porter', ids: ['anspach-hobday-london-black'], why: 'Porter was born in London. This one is poured on nitro for a creamy head.', cards: ['b-porter-scale'] },
    ] },
  { id: 'b-hops', drink: 'beer', tier: 2, icon: '🌿', name: 'The hop ladder',
    summary: 'From light and hoppy to big and hazy. Learn bitterness versus aroma.',
    steps: [
      { title: 'Table beer', ids: ['kernel-table-beer'], why: 'All aroma, little alcohol.', cards: [] },
      { title: 'Session IPA', ids: ['siren-lumina', 'brewpoint-foghorn', 'signature-brew-roadie', 'oakham-citra'], why: 'IPA hops at session strength.', cards: ['b-hops-new'] },
      { title: 'American pale ale', ids: ['brixton-atlantic-apa', 'mad-squirrel-sumo', 'wiper-and-true-kaleidoscope', 'duration-turtles-all-the-way-down'], why: 'Citrus and pine over a biscuit malt base.', cards: [] },
      { title: 'Classic IPA', ids: ['thornbridge-jaipur', 'st-austell-proper-job', 'beak-parade', 'tiny-rebel-clwb-tropica'], why: 'Bitterness plus big aroma.', cards: [] },
      { title: 'West Coast IPA', ids: ['elusive-oregon-trail'], why: 'Dry, clear, piney and properly bitter.', cards: ['b-dryhop'] },
      { title: 'Hazy IPA', ids: ['deya-steady-rolling-man', 'verdant-even-sharks-need-water', 'double-barrelled-kitchen-disco', 'northern-monk-faith', 'tap-social-movement-time-better-spent', 'brew-york-juice-forsyth'], why: 'Late and dry hopping: juicy aroma, soft bitterness. Compare it with the West Coast IPA.', cards: [] },
    ] },
  { id: 'b-cask', drink: 'beer', tier: 2, icon: '🍻', name: 'Cask classics',
    summary: 'Britain’s own way of serving beer. Find a pub with handpumps and work through these.',
    steps: [
      { title: 'Yorkshire legend', ids: ['timothy-taylor-landlord'], why: 'A multi-award-winning bitter that many brewers call their favourite.', cards: ['b-cask'] },
      { title: 'Sussex best', ids: ['harvey-s-sussex-best'], why: 'Earthy English hops and toffee malt.', cards: ['b-hops-uk'] },
      { title: 'Norfolk session bitter', ids: ['woodforde-s-wherry'], why: 'Light, citrusy and easy to drink.', cards: [] },
      { title: 'Modern cask pale', ids: ['verdant-lightbulb', 'oakham-citra', 'abbeydale-heathen'], why: 'New-world hops served the old way.', cards: ['b-glass'] },
      { title: 'Something stronger', ids: ['theakston-old-peculier'], why: 'An old ale: dark fruit, treacle and warmth.', cards: [] },
    ] },
  { id: 'b-beyond', drink: 'beer', tier: 3, icon: '🧪', name: 'Beyond the pint',
    summary: 'Sours, fruit, old ales and beers for everyone: widen what “beer” means to you.',
    steps: [
      { title: 'Fruit sour', ids: ['vault-city-iron-brew-sour'], why: 'Tart and fruity: acidity is the point.', cards: ['b-off'] },
      { title: 'Fruit porter', ids: ['titanic-plum-porter'], why: 'Fruit with roast instead of acid.', cards: [] },
      { title: 'Old ale', ids: ['theakston-old-peculier'], why: 'Rich, malty and dark-fruited.', cards: [] },
      { title: 'Lemon radler', ids: ['left-handed-giant-sicilian-lemonade-radler'], why: 'Half beer, half lemonade, about 2.5%.', cards: [] },
      { title: 'Alcohol-free', ids: ['lucky-saint-lager'], why: 'A 0.5% lager. Can you tell?', cards: [] },
      { title: 'Gluten-free', ids: ['arbor-mosaic-gf-pale-ale', 'saint-monday-american-pale-ale'], why: 'Gluten-free beers that hold their own in the Top 50.', cards: [] },
    ] },
];

/** Throws at build time if a journey or beer points at something that does not exist. */
export function validateTasting(): void {
  const ids = {
    whisky: new Set(bottles.map((b) => b.id)),
    beer: new Set(topBeers.map((b) => b.id)),
  };
  const cards = new Set([...whiskyCards, ...beerCards].map((c) => c.id));
  const styles = new Set(beerStyles.map((s) => s.id));
  const seen = new Set<string>();
  for (const b of [
    ...bottles.map((x) => `whisky:${x.id}`),
    ...topBeers.map((x) => `beer:${x.id}`),
  ]) {
    if (seen.has(b)) throw new Error(`Duplicate tasting id ${b}`);
    seen.add(b);
  }
  for (const b of topBeers)
    if (!styles.has(b.styleId))
      throw new Error(`Beer ${b.id}: unknown styleId ${b.styleId}`);
  for (const j of journeys) {
    for (const s of j.steps) {
      if (s.ids.length === 0) throw new Error(`Journey ${j.id}: empty step`);
      for (const id of s.ids)
        if (!ids[j.drink].has(id))
          throw new Error(`Journey ${j.id}: unknown ${j.drink} ${id}`);
      for (const c of s.cards)
        if (!cards.has(c))
          throw new Error(`Journey ${j.id}: unknown card ${c}`);
    }
  }
}
