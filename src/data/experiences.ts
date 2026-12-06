export type ExperienceDrink = "whisky" | "beer" | "both";

export const experienceAreas = [
  "Speyside",
  "Islay",
  "Highlands & Islands",
  "Lowlands & Edinburgh",
  "Glasgow & West",
  "Campbeltown",
  "Across Scotland",
  "London",
  "Across the UK",
] as const;
export type ExperienceArea = (typeof experienceAreas)[number];

export const experienceTypes = [
  "Distillery tour",
  "Warehouse & cask tasting",
  "Masterclass & blending",
  "Make your own",
  "Brewery tour",
  "Brew day",
  "Festival",
  "Trail & walk",
  "Tasting bar & museum",
] as const;
export type ExperienceType = (typeof experienceTypes)[number];

export interface Experience {
  id: string;
  name: string;
  drink: ExperienceDrink;
  area: ExperienceArea;
  where: string;
  type: ExperienceType;
  summary: string;
  /** Official provider page (every URL is checked with pipeline/check_urls.py's check()). */
  url: string;
  season?: string;
}

// Links go to the provider; prices and dates change, so the site says "check before booking".
export const experiences: Experience[] = [
  // Trails, guides and passports
  {
    id: "malt-trail",
    name: "Malt Whisky Trail",
    drink: "whisky",
    area: "Speyside",
    where: "Moray and Speyside",
    type: "Trail & walk",
    summary:
      "Distilleries and the Speyside Cooperage on one signed route, including the preserved Dallas Dhu (check opening with Historic Environment Scotland).",
    url: "https://maltwhiskytrail.com/",
  },
  {
    id: "hebridean-trail",
    name: "Hebridean Whisky Trail",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "West coast islands",
    type: "Trail & walk",
    summary:
      "Island-hopping by ferry between distilleries from Islay and Jura to Skye, Raasay, Harris and Lewis.",
    url: "https://hebrideanwhisky.com/",
  },
  {
    id: "swa-tours",
    name: "Distillery visitor centres",
    drink: "whisky",
    area: "Across Scotland",
    where: "Across Scotland",
    type: "Trail & walk",
    summary:
      "Over 70 Scotch whisky visitor centres, listed with a map by the Scotch Whisky Association.",
    url: "https://www.scotch-whisky.org.uk/discover-scotch/tours-trails-and-tourism",
  },
  {
    id: "visitscotland",
    name: "VisitScotland distillery guide",
    drink: "whisky",
    area: "Across Scotland",
    where: "Across Scotland",
    type: "Trail & walk",
    summary:
      "Region-by-region guide to visiting distilleries, with warehouse tastings and island tips.",
    url: "https://www.visitscotland.com/things-to-do/food-drink/whisky/distilleries",
  },
  {
    id: "beer-mile",
    name: "Bermondsey Beer Mile",
    drink: "beer",
    area: "London",
    where: "Bermondsey, SE1/SE16",
    type: "Trail & walk",
    summary:
      "Railway-arch taprooms from London Bridge to South Bermondsey. Best on a Saturday; pace yourself with thirds.",
    url: "https://www.openstreetmap.org/#map=15/51.4975/-0.0700",
  },
  {
    id: "beer-passport",
    name: "Beer Passport",
    drink: "beer",
    area: "London",
    where: "London-wide",
    type: "Trail & walk",
    summary:
      "Pocket passport to 80+ London brewery taprooms with a stamp and discount at each. Endorsed by the London Brewers Alliance.",
    url: "https://beerpassport.co.uk/",
  },
  {
    id: "london-brewers",
    name: "London Brewers’ Alliance",
    drink: "beer",
    area: "London",
    where: "London-wide",
    type: "Trail & walk",
    summary:
      "The trade body for London’s independent breweries: a good starting point for finding taprooms and events across the city.",
    url: "https://www.londonbrewers.org/",
  },

  // Islay
  {
    id: "lagavulin",
    name: "Lagavulin distillery tours",
    drink: "whisky",
    area: "Islay",
    where: "Port Ellen, Islay",
    type: "Distillery tour",
    summary:
      "Visit the south-coast distillery behind the 16 Year Old, with tours and tastings in the old warehouse setting.",
    url: "https://www.malts.com/en/distilleries/lagavulin",
  },
  {
    id: "laphroaig",
    name: "Laphroaig distillery tours",
    drink: "whisky",
    area: "Islay",
    where: "Port Ellen, Islay",
    type: "Distillery tour",
    summary:
      "The famously medicinal Islay malt: tours of the shoreside distillery, including its floor maltings.",
    url: "https://www.laphroaig.com/",
  },
  {
    id: "ardbeg",
    name: "Ardbeg distillery and café",
    drink: "whisky",
    area: "Islay",
    where: "Port Ellen, Islay",
    type: "Distillery tour",
    summary:
      "Tours and tastings at the heavily peated distillery, plus a well-known café on site.",
    url: "https://www.ardbeg.com/",
  },
  {
    id: "bowmore",
    name: "Bowmore distillery tours and experiences",
    drink: "whisky",
    area: "Islay",
    where: "Bowmore, Islay",
    type: "Distillery tour",
    summary:
      "Islay’s oldest licensed distillery, with tours and tastings in the island’s main village.",
    url: "https://www.bowmore.com/distillery-tours-and-experiences",
  },
  {
    id: "kilchoman",
    name: "Kilchoman farm distillery",
    drink: "whisky",
    area: "Islay",
    where: "Machir Bay, Islay",
    type: "Distillery tour",
    summary:
      "A farm distillery on Islay’s west coast that grows part of its own barley, with tours and a café.",
    url: "https://www.kilchomandistillery.com/",
  },
  {
    id: "bruichladdich",
    name: "Bruichladdich distillery tours",
    drink: "whisky",
    area: "Islay",
    where: "Bruichladdich, Islay",
    type: "Distillery tour",
    summary:
      "Tours of the Victorian distillery on Loch Indaal, home of Bruichladdich, Port Charlotte and Octomore.",
    url: "https://www.bruichladdich.com/",
  },

  // Speyside
  {
    id: "glenfiddich",
    name: "Glenfiddich distillery tours",
    drink: "whisky",
    area: "Speyside",
    where: "Dufftown",
    type: "Distillery tour",
    summary:
      "Family-owned distillery in Dufftown offering tours and tastings from its visitor centre.",
    url: "https://www.glenfiddich.com/",
  },
  {
    id: "glen-grant",
    name: "Glen Grant distillery and gardens",
    drink: "whisky",
    area: "Speyside",
    where: "Rothes",
    type: "Distillery tour",
    summary:
      "A Malt Whisky Trail distillery in Rothes, known for its Victorian garden laid out by Major James Grant.",
    url: "https://www.theglengrant.com/visit-us/",
  },
  {
    id: "glenfarclas",
    name: "Glenfarclas distillery tours",
    drink: "whisky",
    area: "Speyside",
    where: "Ballindalloch",
    type: "Distillery tour",
    summary:
      "Family-owned by the Grants since 1865, with tours and tastings in the shadow of Ben Rinnes.",
    url: "https://glenfarclas.com/",
  },
  {
    id: "balvenie",
    name: "The Balvenie distillery tours",
    drink: "whisky",
    area: "Speyside",
    where: "Dufftown",
    type: "Distillery tour",
    summary:
      "Small-group tours that show traditional floor malting, a cooperage and coppersmith work. Booking is advised.",
    url: "https://www.balvenie.com/",
  },
  {
    id: "glenlivet",
    name: "The Glenlivet distillery visits",
    drink: "whisky",
    area: "Speyside",
    where: "Ballindalloch",
    type: "Distillery tour",
    summary:
      "The “original” Speyside distillery in the Livet glen, with tours and tastings.",
    url: "https://www.theglenlivet.com/",
  },
  {
    id: "macallan",
    name: "The Macallan distillery experiences",
    drink: "whisky",
    area: "Speyside",
    where: "Craigellachie",
    type: "Distillery tour",
    summary:
      "Tours of the architecturally striking distillery and estate, with tastings of its sherry-cask whiskies.",
    url: "https://www.themacallan.com/",
  },
  {
    id: "aberlour",
    name: "Aberlour distillery visits",
    drink: "whisky",
    area: "Speyside",
    where: "Aberlour",
    type: "Warehouse & cask tasting",
    summary:
      "Known for its in-depth visit experiences, including tasting straight from the cask.",
    url: "https://www.aberlour.com/",
  },
  {
    id: "benromach",
    name: "Benromach distillery tours",
    drink: "whisky",
    area: "Speyside",
    where: "Forres",
    type: "Distillery tour",
    summary:
      "One of Speyside’s smallest working distilleries, owned by independent bottler Gordon & MacPhail.",
    url: "https://www.benromach.com/",
  },
  {
    id: "cooperage",
    name: "Speyside Cooperage visitor centre",
    drink: "whisky",
    area: "Speyside",
    where: "Craigellachie",
    type: "Tasting bar & museum",
    summary:
      "Watch coopers repair and build whisky casks from a viewing gallery. A stop on the Malt Whisky Trail.",
    url: "https://speysidecooperage.co.uk/",
  },
  {
    id: "tullibardine",
    name: "Tullibardine distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Blackford, Perthshire",
    type: "Distillery tour",
    summary:
      "A Perthshire distillery with a visitor centre and tours, just off the main road north.",
    url: "https://www.tullibardine.com/",
  },
  {
    id: "spirit-of-speyside",
    name: "Spirit of Speyside Whisky Festival",
    drink: "whisky",
    area: "Speyside",
    where: "Across Speyside",
    type: "Festival",
    summary:
      "A multi-day festival of distillery events, tastings, tours and music across the Speyside region.",
    url: "https://www.spiritofspeyside.com/",
    season: "Usually spring",
  },
  {
    id: "feis-ile",
    name: "Fèis Ìle, the Islay Festival",
    drink: "whisky",
    area: "Islay",
    where: "Across Islay",
    type: "Festival",
    summary:
      "Islay’s festival of music and malt: each distillery hosts its own open day, often with festival-only bottlings.",
    url: "https://feisile.co.uk/",
    season: "Usually late May",
  },
  {
    id: "whisky-show",
    name: "The Whisky Show",
    drink: "whisky",
    area: "London",
    where: "London",
    type: "Festival",
    summary:
      "The Whisky Exchange’s whisky festival in London: masterclasses and hundreds of drams under one roof.",
    url: "https://whiskyshow.com/",
    season: "Usually autumn",
  },
  {
    id: "blair-athol",
    name: "Blair Athol distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Pitlochry",
    type: "Distillery tour",
    summary:
      "Diageo’s Pitlochry distillery, the heart of Bell’s blended Scotch, with tours from its visitor centre.",
    url: "https://www.malts.com/en-gb/distilleries/blair-athol",
  },
  {
    id: "dalwhinnie",
    name: "Dalwhinnie distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Dalwhinnie",
    type: "Distillery tour",
    summary:
      "One of Scotland’s highest distilleries, beside the A9, with tours and tastings from its visitor centre.",
    url: "https://www.malts.com/en-gb/distilleries/dalwhinnie",
  },
  {
    id: "lindores-abbey",
    name: "Lindores Abbey Distillery",
    drink: "whisky",
    area: "Lowlands & Edinburgh",
    where: "Newburgh, Fife",
    type: "Distillery tour",
    summary:
      "Beside the abbey ruins tied to the earliest written record of Scotch, in the 1494 Exchequer Rolls.",
    url: "https://www.lindoresabbeydistillery.com/",
  },

  // Highlands and islands
  {
    id: "talisker",
    name: "Talisker distillery tours",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Carbost, Isle of Skye",
    type: "Distillery tour",
    summary:
      "Skye’s oldest working distillery, on the shore of Loch Harport, with tours and tastings.",
    url: "https://www.malts.com/en/distilleries/talisker",
  },
  {
    id: "highland-park",
    name: "Highland Park distillery tours",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Kirkwall, Orkney",
    type: "Distillery tour",
    summary:
      "Orkney’s historic distillery, with tours covering its own maltings and tastings.",
    url: "https://www.highlandparkwhisky.com/",
  },
  {
    id: "oban",
    name: "Oban distillery tours",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Oban, Argyll",
    type: "Distillery tour",
    summary:
      "A small distillery in the middle of the west-coast port town, easy to combine with the ferries.",
    url: "https://www.malts.com/en/distilleries/oban",
  },
  {
    id: "clynelish",
    name: "Clynelish distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Brora, Sutherland",
    type: "Distillery tour",
    summary:
      "A waxy, coastal Highland malt on the North Coast 500 route, with a visitor centre.",
    url: "https://www.malts.com/en/distilleries/clynelish",
  },
  {
    id: "glenmorangie",
    name: "Glenmorangie distillery tours",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Tain, Ross-shire",
    type: "Distillery tour",
    summary:
      "Distillery tours and tastings at the home of Scotland’s tallest stills.",
    url: "https://www.glenmorangie.com/",
  },
  {
    id: "dalmore",
    name: "The Dalmore distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Alness, Ross-shire",
    type: "Distillery tour",
    summary:
      "Tours and tastings on the Cromarty Firth, known for its sherry-cask-matured Highland malt.",
    url: "https://www.thedalmore.com/",
  },
  {
    id: "old-pulteney",
    name: "Old Pulteney distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Wick, Caithness",
    type: "Distillery tour",
    summary:
      "The “maritime malt” from Scotland’s far north-east, with tours at the harbour-town distillery.",
    url: "https://oldpulteney.com/",
  },
  {
    id: "wolfburn",
    name: "Wolfburn distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Thurso, Caithness",
    type: "Distillery tour",
    summary:
      "The UK’s most northerly mainland distillery, a modern revival of a lost 19th-century site.",
    url: "https://wolfburn.com/",
  },
  {
    id: "tobermory",
    name: "Tobermory distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Tobermory, Isle of Mull",
    type: "Distillery tour",
    summary:
      "The Isle of Mull’s only distillery, on the colourful harbour front.",
    url: "https://tobermorydistillery.com/",
  },
  {
    id: "jura",
    name: "Isle of Jura distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Craighouse, Isle of Jura",
    type: "Distillery tour",
    summary:
      "A short ferry hop from Islay: the island’s one village and one distillery.",
    url: "https://www.jurawhisky.com/en-gb/",
  },
  {
    id: "arran",
    name: "Isle of Arran distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Lochranza, Isle of Arran",
    type: "Distillery tour",
    summary:
      "A visitor-friendly island distillery in the north of Arran, reachable from the Ayrshire coast.",
    url: "https://www.arranwhisky.com/",
  },

  // Lowlands, Perthshire, Edinburgh and Glasgow
  {
    id: "edradour",
    name: "Edradour distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Pitlochry, Perthshire",
    type: "Distillery tour",
    summary:
      "One of Scotland’s smallest distilleries, set among whitewashed farm-style buildings near Pitlochry.",
    url: "https://www.edradour.com/",
  },
  {
    id: "glenturret",
    name: "The Glenturret distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Crieff, Perthshire",
    type: "Distillery tour",
    summary:
      "Often described as Scotland’s oldest working distillery, with tours and a restaurant on site.",
    url: "https://theglenturret.com/",
  },
  {
    id: "deanston",
    name: "Deanston distillery",
    drink: "whisky",
    area: "Highlands & Islands",
    where: "Doune, Stirlingshire",
    type: "Distillery tour",
    summary:
      "A distillery in a converted 18th-century cotton mill on the River Teith.",
    url: "https://www.deanston.com/",
  },
  {
    id: "glengoyne-tours",
    name: "Glengoyne distillery tours",
    drink: "whisky",
    area: "Glasgow & West",
    where: "Dumgoyne, near Glasgow",
    type: "Distillery tour",
    summary:
      "A Highland distillery a short drive north of Glasgow, with tours and tastings.",
    url: "https://www.glengoyne.com/visit/",
  },
  {
    id: "clydeside",
    name: "The Clydeside Distillery",
    drink: "whisky",
    area: "Glasgow & West",
    where: "Queen’s Dock, Glasgow",
    type: "Distillery tour",
    summary:
      "A city-centre distillery in the former Pumphouse on the Clyde, with tours and tastings.",
    url: "https://www.theclydeside.com/",
  },
  {
    id: "auchentoshan",
    name: "Auchentoshan distillery",
    drink: "whisky",
    area: "Glasgow & West",
    where: "Clydebank",
    type: "Distillery tour",
    summary:
      "A triple-distilled Lowland malt on the edge of Glasgow, with tours and tastings.",
    url: "https://www.auchentoshan.com/",
  },
  {
    id: "glenkinchie",
    name: "Glenkinchie distillery",
    drink: "whisky",
    area: "Lowlands & Edinburgh",
    where: "Pencaitland, East Lothian",
    type: "Distillery tour",
    summary:
      "The “Edinburgh malt”, a Lowland distillery about 15 miles from the city, with a visitor centre.",
    url: "https://www.malts.com/en/distilleries/glenkinchie",
  },
  {
    id: "holyrood",
    name: "Holyrood Distillery visits",
    drink: "whisky",
    area: "Lowlands & Edinburgh",
    where: "Edinburgh, near Holyrood Park",
    type: "Distillery tour",
    summary:
      "Edinburgh’s first single malt distillery in nearly a century, in a restored railway building.",
    url: "https://holyrooddistillery.co.uk/visit-us/",
  },
  {
    id: "swe",
    name: "The Scotch Whisky Experience",
    drink: "whisky",
    area: "Lowlands & Edinburgh",
    where: "Royal Mile, Edinburgh",
    type: "Tasting bar & museum",
    summary:
      "A Royal Mile attraction covering the story of Scotch, with tours, tastings and one of the largest whisky collections.",
    url: "https://www.scotchwhiskyexperience.co.uk/tours/",
  },
  {
    id: "jw-princes-street",
    name: "Johnnie Walker Princes Street",
    drink: "whisky",
    area: "Lowlands & Edinburgh",
    where: "Princes Street, Edinburgh",
    type: "Tasting bar & museum",
    summary:
      "A multi-storey whisky attraction and rooftop bar showing the history of the Johnnie Walker blends.",
    url: "https://www.johnniewalker.com/",
  },

  // Campbeltown and make your own
  {
    id: "springbank-school",
    name: "Springbank Whisky School",
    drink: "whisky",
    area: "Campbeltown",
    where: "Campbeltown, Kintyre",
    type: "Make your own",
    summary:
      "Hands-on courses at Springbank where you work through the distillery’s traditional production stages.",
    url: "https://www.springbank.scot/whisky-school/",
  },
  {
    id: "glen-scotia",
    name: "Glen Scotia distillery",
    drink: "whisky",
    area: "Campbeltown",
    where: "Campbeltown, Kintyre",
    type: "Distillery tour",
    summary:
      "One of Campbeltown’s working distilleries, with tours and tastings in the town centre.",
    url: "https://www.glenscotia.com/",
  },
  {
    id: "campbeltown-festival",
    name: "Campbeltown Malts Festival",
    drink: "whisky",
    area: "Campbeltown",
    where: "Campbeltown, Kintyre",
    type: "Festival",
    summary:
      "A week of open days, tastings and events across the Campbeltown whisky community.",
    url: "https://www.campbeltownmaltsfestival.com/",
    season: "Usually late May",
  },

  // London beer
  {
    id: "griffin",
    name: "Fuller’s Griffin Brewery tour",
    drink: "beer",
    area: "London",
    where: "Chiswick, W4",
    type: "Brewery tour",
    summary:
      "Tours of the historic riverside brewery behind London Pride and ESB.",
    url: "https://www.fullersbrewery.co.uk/pages/brewery-tours",
  },
  {
    id: "camden-town",
    name: "Camden Town Brewery visits",
    drink: "beer",
    area: "London",
    where: "Kentish Town, NW5",
    type: "Brewery tour",
    summary: "Brewery tours and a taproom at the home of Camden Hells.",
    url: "https://camdentownbrewery.com/pages/brewery-tours",
  },
  {
    id: "beavertown",
    name: "Beavertown Brewery",
    drink: "beer",
    area: "London",
    where: "Beaverworld, Ponders End, Enfield EN3",
    type: "Tasting bar & museum",
    summary:
      "The Gamma Ray and Neck Oil brewery, at its Beaverworld site in Ponders End, Enfield. Check the website for taproom and visitor options.",
    url: "https://beavertownbrewery.co.uk/",
  },
  {
    id: "london-beer-lab",
    name: "London Beer Lab brew day",
    drink: "beer",
    area: "London",
    where: "Brixton, SW9",
    type: "Brew day",
    summary:
      "Brew your own batch in a small group over about five hours and take the bottles home.",
    url: "https://www.londonbeerlab.com/beer-making-experiences",
  },
  {
    id: "sambrooks",
    name: "Sambrook’s Brewer for the Day",
    drink: "beer",
    area: "London",
    where: "Wandsworth, SW18",
    type: "Brew day",
    summary:
      "Spend a day brewing alongside the team at the Ram Brewery site in Wandsworth.",
    url: "https://www.sambrooksbrewery.co.uk/pages/tours#brewer-for-the-day",
  },
  {
    id: "brewhouse-kitchen",
    name: "Brewhouse & Kitchen brewer day",
    drink: "beer",
    area: "London",
    where: "Highbury, N5 (and other sites)",
    type: "Brew day",
    summary:
      "A day with the brewer: mash in, learn the process, lunch and a mini keg to take home.",
    url: "https://brewhouseandkitchen.com/experiences/brewery-experience-day",
  },
  {
    id: "sambrooks-tour",
    name: "Sambrook’s Ram Brewery tour",
    drink: "beer",
    area: "London",
    where: "Wandsworth, SW18",
    type: "Brewery tour",
    summary:
      "Heritage centre tours and tasting tours on the historic Ram Brewery site.",
    url: "https://www.sambrooksbrewery.co.uk/pages/tours",
  },
  {
    id: "guinness-open-gate",
    name: "Guinness Open Gate Brewery",
    drink: "beer",
    area: "London",
    where: "Covent Garden, WC2",
    type: "Brewery tour",
    summary:
      "Tours and a Guinness masterclass at the London brewery and bar in Old Brewer’s Yard.",
    url: "https://opengatelondon.guinness.com/en/tours",
  },
  {
    id: "three-locks",
    name: "3 Locks brewery tour",
    drink: "beer",
    area: "London",
    where: "Camden Market, NW1",
    type: "Brewery tour",
    summary: "A 1.5-hour tour of the canal-side brewery with six tastings.",
    url: "https://www.3locksbeer.com/brewery-tour",
  },
  {
    id: "battersea-brewery",
    name: "Battersea Brewery tours & tastings",
    drink: "beer",
    area: "London",
    where: "Battersea, SW11",
    type: "Brewery tour",
    summary:
      "Brewery tours and tastings at the taproom under the railway arches.",
    url: "https://batterseabrew.co.uk/tours-tastings/",
  },
  {
    id: "small-beer",
    name: "Small Beer brewery tour",
    drink: "beer",
    area: "London",
    where: "Bermondsey, SE16",
    type: "Brewery tour",
    summary:
      "A tour of the low-alcohol specialist brewery at the south end of the Bermondsey Beer Mile.",
    url: "https://theoriginalsmallbeer.com/pages/taproom-brewery-tours",
  },
  {
    id: "twickenham-fine-ales",
    name: "Twickenham Fine Ales tour",
    drink: "beer",
    area: "London",
    where: "Twickenham, TW2",
    type: "Brewery tour",
    summary:
      "See how beer is made at the long-running south-west London brewery.",
    url: "https://www.twickenham-fine-ales.co.uk/tour",
  },
  {
    id: "pillars",
    name: "Pillars tour & tasting",
    drink: "beer",
    area: "London",
    where: "Walthamstow, E17",
    type: "Brewery tour",
    summary:
      "A ticketed Saturday tour and tasting at the lager brewery. Booking via DesignMyNight.",
    url: "https://www.designmynight.com/london/bars/walthamstow/pillars-brewery/pillars-brewery-tour-tasting-afternoon",
  },
  {
    id: "five-points",
    name: "Five Points brewery tour",
    drink: "beer",
    area: "London",
    where: "Hackney, E8",
    type: "Brewery tour",
    summary:
      "Brewery tour and tasting from the Mare Street taproom. Booking via DesignMyNight.",
    url: "https://www.designmynight.com/london/bars/hackney/the-five-points-brewing-company-mare-street-taproom/the-five-points-brewery-tours-and-tastings",
  },
  {
    id: "wimbledon-brewery",
    name: "Wimbledon Brewery tour",
    drink: "beer",
    area: "London",
    where: "Wimbledon, SW19",
    type: "Brewery tour",
    summary:
      "A tour of the brewery, followed by its taproom. Booking via DesignMyNight.",
    url: "https://www.designmynight.com/uk/whats-on/walks-tours/wimbledon-brewery-tour",
  },
  {
    id: "mash-paddle",
    name: "Mash Paddle brew experience",
    drink: "beer",
    area: "London",
    where: "Bermondsey, SE16",
    type: "Brew day",
    summary:
      "Brew your own beer in a group of one to six, over four to five hours.",
    url: "https://www.mashpaddlebrewery.com/brewing-with-mash-paddle-brewery/",
  },
  {
    id: "brewhouse-masterclass",
    name: "Brewhouse & Kitchen masterclasses",
    drink: "both",
    area: "London",
    where: "Several London sites",
    type: "Masterclass & blending",
    summary:
      "Tutored masterclasses covering beer, gin, whisky and rum at the brewpub group’s venues.",
    url: "https://www.brewhouseandkitchen.com/experiences",
  },
  {
    id: "gbbf",
    name: "Great British Beer Festival",
    drink: "beer",
    area: "London",
    where: "London",
    type: "Festival",
    summary:
      "CAMRA’s flagship festival of cask ale, keg beer and cider, run in London for much of its recent history.",
    url: "https://camra.org.uk/gbbf",
    season: "Usually August",
  },
  {
    id: "lcbf",
    name: "London Craft Beer Festival",
    drink: "beer",
    area: "London",
    where: "London",
    type: "Festival",
    summary:
      "A craft-beer festival bringing UK and international brewers together in London.",
    url: "https://londoncraftbeerfestival.co.uk/",
    season: "Usually summer",
  },

  // London whisky
  {
    id: "milroys",
    name: "Milroy’s of Soho",
    drink: "whisky",
    area: "London",
    where: "Soho, W1",
    type: "Tasting bar & museum",
    summary:
      "A long-established Soho whisky shop and bar, with a deep range to taste and ask about.",
    url: "https://milroysofsoho.com/",
  },
  {
    id: "east-london-liquor",
    name: "East London Liquor Company",
    drink: "whisky",
    area: "London",
    where: "Bow Wharf, E3",
    type: "Distillery tour",
    summary:
      "A distillery and bar by the Regent’s Canal in Bow, with tours, tastings and cocktail sessions.",
    url: "https://eastlondonliquorcompany.com/",
  },
];
