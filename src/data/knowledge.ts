// Hand-written knowledge base for Dram & Draught. Original text; facts checked against producers,
// the Scotch Whisky Regulations 2009 and published histories. Keep claims general where they change.

export type Region = 'Speyside' | 'Highland' | 'Lowland' | 'Islay' | 'Islands' | 'Campbeltown';

export interface WhiskyRegion {
  name: Region;
  tagline: string;
  character: string;
  flavours: string[];
  /** 0-5 on each axis, typical not absolute */
  profile: { smoke: number; fruit: number; sweet: number; spice: number; maritime: number; body: number };
  classics: string[]; // distillery names worth starting with
  clues: string[]; // ordered hardest to easiest, for the Blind Detective game
  fact: string;
  colour: string;
}

export const whiskyRegions: WhiskyRegion[] = [
  {
    name: 'Speyside',
    tagline: 'Orchard fruit and honey along the River Spey',
    character:
      'Home to about half of Scotland’s malt distilleries, packed into the glens around the River Spey. The house style leans elegant: pear, apple, honey and vanilla from bourbon casks, or rich dried fruit and spice where sherry casks lead.',
    flavours: ['green apple', 'pear', 'honey', 'vanilla', 'dried fruit', 'malt'],
    profile: { smoke: 1, fruit: 4, sweet: 4, spice: 2, maritime: 0, body: 3 },
    classics: ['Glenfiddich', 'The Glenlivet', 'Macallan', 'Aberlour', 'Glenfarclas', 'Balvenie', 'Cragganmore'],
    clues: [
      'More distilleries crowd into this area than any other part of Scotland.',
      'Two of the world’s best-selling single malts come from here.',
      'A famous trail links eight distilleries and a cooperage.',
      'The river that names it is one of Scotland’s great salmon rivers.',
    ],
    fact: 'The Malt Whisky Trail is the only one of its kind: eight distilleries and the Speyside Cooperage on one signed route.',
    colour: '#d4a24c',
  },
  {
    name: 'Highland',
    tagline: 'The biggest region, from heather-soft to coastal and waxy',
    character:
      'Everything north of the Highland Boundary Fault that is not Speyside or an island. Too big for one style: northern coast drams can be waxy and briny, the east fruity and malty, the south light and floral, the west gently smoky.',
    flavours: ['heather', 'honey', 'orange peel', 'wax', 'light smoke', 'sea spray'],
    profile: { smoke: 2, fruit: 3, sweet: 3, spice: 3, maritime: 2, body: 3 },
    classics: ['Glenmorangie', 'Dalmore', 'Oban', 'Clynelish', 'Aberfeldy', 'Old Pulteney', 'Glendronach'],
    clues: [
      'By area it is the largest of the whisky regions.',
      'A geological fault line marks its southern edge.',
      'One distillery here claims the tallest stills in Scotland.',
      'Its coastal distilleries include one in Wick, and one in the "gateway to the isles".',
    ],
    fact: 'Glenmorangie’s stills have necks over five metres tall, so only the lightest vapours reach the top.',
    colour: '#8a6bbf',
  },
  {
    name: 'Lowland',
    tagline: 'Soft, grassy, floral: the gentle south',
    character:
      'South of the Highland line. Historically known for light, triple-distilled malts and huge grain distilleries that feed blends. A wave of new distilleries since 2005 has made it the most exciting region to watch.',
    flavours: ['cut grass', 'lemon', 'meadow flowers', 'cereal', 'marzipan'],
    profile: { smoke: 0, fruit: 3, sweet: 3, spice: 1, maritime: 0, body: 2 },
    classics: ['Auchentoshan', 'Glenkinchie', 'Bladnoch', 'Kingsbarns', 'Lindores Abbey', 'Rosebank', 'Daftmill'],
    clues: [
      'Its traditional style is the lightest in Scotland.',
      'One of its distilleries still triple-distils every drop, like the Irish.',
      'Most of Scotland’s grain whisky for blends is made here.',
      'A distillery near Edinburgh is often called the capital’s malt.',
    ],
    fact: 'Lindores Abbey sits beside the abbey named in the 1494 Exchequer Roll, the earliest written record of Scotch.',
    colour: '#6fb36b',
  },
  {
    name: 'Islay',
    tagline: 'Peat smoke, iodine and the Atlantic',
    character:
      'A small island off the west coast with ten working distilleries. The south coast trio built the reputation for heavy peat smoke, medicinal notes and sea salt, while the north makes softer, often unpeated malts.',
    flavours: ['peat smoke', 'iodine', 'tar', 'sea salt', 'lemon', 'seaweed'],
    profile: { smoke: 5, fruit: 2, sweet: 2, spice: 2, maritime: 5, body: 4 },
    classics: ['Lagavulin', 'Laphroaig', 'Ardbeg', 'Bowmore', 'Caol Ila', 'Bruichladdich', 'Kilchoman', 'Bunnahabhain'],
    clues: [
      'This whisky smells of the coast and of a bonfire.',
      'Locals call it the Queen of the Hebrides.',
      'Three famous neighbours line one stretch of its south coast.',
      'One of its distilleries made a whisky peated to over 300 parts per million.',
    ],
    fact: 'Port Ellen closed in 1983 and became a cult name among collectors; Diageo rebuilt it and it began distilling again in 2024.',
    colour: '#4a8fb8',
  },
  {
    name: 'Islands',
    tagline: 'Salt, smoke and heather from Orkney to Arran',
    character:
      'Not an official region in the Scotch rules, but a useful one: Skye, Orkney, Mull, Jura, Arran, Raasay, Harris and Lewis. Expect sea air, often a little smoke, and plenty of individuality.',
    flavours: ['sea salt', 'pepper', 'heather honey', 'gentle smoke', 'citrus'],
    profile: { smoke: 3, fruit: 3, sweet: 3, spice: 3, maritime: 4, body: 3 },
    classics: ['Talisker', 'Highland Park', 'Scapa', 'Jura', 'Arran', 'Tobermory', 'Isle of Raasay', 'Torabhaig'],
    clues: [
      'Officially these distilleries are counted as Highland.',
      'Its most famous Skye dram is known for a peppery kick.',
      'One distillery here dries its malt over aromatic Orkney peat.',
      'A ferry is the usual way to reach every one of them.',
    ],
    fact: 'Highland Park and Scapa on Orkney are among the most northerly whisky distilleries in Scotland.',
    colour: '#3fb0a5',
  },
  {
    name: 'Campbeltown',
    tagline: 'Briny, oily and funky: the lost whisky capital',
    character:
      'A harbour town on the Kintyre peninsula that once had around thirty distilleries and called itself the whisky capital of the world. Only three survive, making salty, oily, slightly funky malts with a cult following.',
    flavours: ['brine', 'engine oil', 'toffee', 'damp earth', 'light smoke'],
    profile: { smoke: 2, fruit: 2, sweet: 3, spice: 2, maritime: 4, body: 4 },
    classics: ['Springbank', 'Glen Scotia', 'Glengyle (Kilkerran)'],
    clues: [
      'In Victorian times this town had dozens of distilleries.',
      'Today only three are left, so it is the smallest region.',
      'One distillery here malts, distils, matures and bottles all on site.',
      'It sits near the tip of the Kintyre peninsula.',
    ],
    fact: 'Springbank does everything on site, from floor malting to bottling, and makes three styles: Springbank, Longrow (peated) and Hazelburn (triple-distilled).',
    colour: '#c0623f',
  },
];

export interface Card {
  id: string;
  title: string;
  body: string;
  tags: string[];
  level: 1 | 2 | 3; // unlocked at Novice, Enthusiast, Connoisseur
}

export const whiskyCards: Card[] = [
  { id: 'w-scotch-rules', level: 1, tags: ['rules'], title: 'What makes it Scotch',
    body: 'Scotch whisky must be distilled and matured in Scotland, in oak casks of no more than 700 litres, for at least three years, and bottled at 40% ABV or more. Only water and plain caramel colouring may be added. These rules come from the Scotch Whisky Regulations 2009.' },
  { id: 'w-age', level: 1, tags: ['age'], title: 'Reading an age statement',
    body: 'The age on the label is the youngest whisky in the bottle. A 12 year old can contain much older whisky, never younger. Time in the bottle does not count: whisky stops ageing once it leaves the cask.' },
  { id: 'w-nas', level: 2, tags: ['age'], title: 'No age statement (NAS)',
    body: 'A bottle with no age is still at least three years old. Distillers use NAS to blend young lively spirit with older stock freely. Judge it by taste and price, not by the missing number.' },
  { id: 'w-older', level: 2, tags: ['age'], title: 'Is older always better?',
    body: 'Older whisky has spent longer taking colour, tannin and flavour from wood. Past a point oak can dominate, and peat smoke fades with time. Many people prefer a vibrant 10 year old Islay to a tired 30 year old.' },
  { id: 'w-categories', level: 1, tags: ['rules'], title: 'Five kinds of Scotch',
    body: 'Single Malt: malted barley, pot stills, one distillery. Single Grain: one distillery, may use other cereals. Blended Malt: malts from several distilleries. Blended Grain: grains from several. Blended Scotch: malt and grain together, most of the Scotch sold worldwide.' },
  { id: 'w-angels', level: 1, tags: ['casks'], title: 'The angels’ share',
    body: 'A cask loses around two per cent of its volume a year to evaporation in Scotland’s cool damp warehouses. Over 18 years that is roughly a third of the cask gone to the angels.' },
  { id: 'w-bourbon', level: 1, tags: ['casks'], title: 'Ex-bourbon casks',
    body: 'Most Scotch matures in American oak barrels that first held bourbon. They give vanilla, coconut, honey and soft spice. First-fill casks give the most; refill casks give less, letting the distillery character show.' },
  { id: 'w-sherry', level: 2, tags: ['casks'], title: 'Sherry casks',
    body: 'European oak casks seasoned with sherry give dried fruit, Christmas cake, nuts and spice. Oloroso brings rich nutty fruit; Pedro Ximénez (PX) brings sticky raisin sweetness.' },
  { id: 'w-sizes', level: 2, tags: ['casks'], title: 'Cask sizes',
    body: 'Quarter cask about 125 litres, barrel about 200, hogshead about 250, butt about 500. Smaller casks have more wood per litre of spirit, so they flavour whisky faster.' },
  { id: 'w-finish', level: 2, tags: ['casks'], title: 'Cask finishes',
    body: 'A finish is a final few months or years in a second cask, such as port, rum, wine or sherry, after most of the maturation in another. It adds a layer on top rather than rebuilding the whisky.' },
  { id: 'w-peat', level: 1, tags: ['peat'], title: 'Where smoke comes from',
    body: 'Peat is partly rotted plant matter cut from bogs. Burning it to dry malted barley coats the grain in phenols, which carry through distillation as smoke, tar and medicinal notes.' },
  { id: 'w-ppm', level: 2, tags: ['peat'], title: 'Parts per million',
    body: 'Peating is measured as phenol parts per million (ppm) in the malt. Lightly peated malts sit under 10 ppm, heavily peated Islay malts at about 35 to 55 ppm, and Bruichladdich’s Octomore has gone past 300 ppm. Much of it is lost in the still, so the glass is gentler than the number.' },
  { id: 'w-peat-terroir', level: 3, tags: ['peat'], title: 'Peat has terroir',
    body: 'Islay peat, rich in seaweed and moss, tends to medicinal, iodine notes. Orkney peat, made mostly of heather since the islands have few trees, gives a sweeter, floral smoke.' },
  { id: 'w-making', level: 1, tags: ['production'], title: 'From barley to cask in five steps',
    body: 'Malting: barley is soaked, sprouted and dried. Mashing: ground malt in hot water releases sugars into wort. Fermenting: yeast turns wort into a 7 to 9% "wash". Distilling: two passes in copper pot stills. Maturing: at least three years in oak.' },
  { id: 'w-stills', level: 2, tags: ['production'], title: 'Still shape matters',
    body: 'Tall, narrow stills make more vapour fall back and redistil, giving lighter, fruitier spirit. Short, squat stills let heavier compounds through, giving oily, robust spirit. Distilleries copy dents when replacing stills to keep their character.' },
  { id: 'w-cut', level: 3, tags: ['production'], title: 'The cut',
    body: 'The stillman keeps only the "heart" of the spirit run. The early foreshots and the late feints go back to be redistilled. Where the cut points sit is one of the biggest choices behind a distillery’s style.' },
  { id: 'w-cs', level: 2, tags: ['label'], title: 'Cask strength',
    body: 'Bottled straight from the cask without adding water, often 50 to 65% ABV. Add water a few drops at a time to find where it opens up.' },
  { id: 'w-chill', level: 3, tags: ['label'], title: 'Chill filtration',
    body: 'Chilling and filtering stops whisky going cloudy when cold or when water is added, but removes some oils. Many enthusiast bottlings say "non chill-filtered" and are bottled at 46% or more so they stay clear.' },
  { id: 'w-colour', level: 3, tags: ['label'], title: 'Colour can be adjusted',
    body: 'Plain caramel colouring (E150a) is allowed in Scotch to keep batches looking the same. Colour alone tells you little about age or casks. Labels saying "natural colour" have none added.' },
  { id: 'w-water', level: 1, tags: ['tasting'], title: 'Why add water',
    body: 'A few drops of water can release aromas held back by alcohol, especially in high-strength whisky. Add it a little at a time; you cannot take it out.' },
  { id: 'w-nose', level: 1, tags: ['tasting'], title: 'How to nose',
    body: 'Use a tulip glass. Keep your mouth slightly open and nose gently: alcohol numbs the senses if you breathe in hard. Come back after a minute; the whisky changes in the glass.' },
  { id: 'w-finish-taste', level: 2, tags: ['tasting'], title: 'Palate and finish',
    body: 'Hold a small sip on your tongue for a few seconds before swallowing. The finish is what stays: short and clean, or long and drying, or warming and spicy.' },
  { id: 'w-lost', level: 2, tags: ['history'], title: 'Ghost distilleries',
    body: 'The 1980s whisky slump closed many distilleries, including Port Ellen, Brora and Rosebank. Their remaining casks became collectors’ treasures, and all three have since been rebuilt and are distilling again.' },
  { id: 'w-1494', level: 3, tags: ['history'], title: 'The oldest record',
    body: 'The earliest written mention of Scotch is in the Exchequer Rolls of 1494: "eight bolls of malt to Friar John Cor wherewith to make aqua vitae".' },
  { id: 'w-excise', level: 3, tags: ['history'], title: 'Smugglers and the 1823 Act',
    body: 'Heavy taxes once made illicit stills common in the Highlands. The Excise Act of 1823 made licensed distilling worthwhile, and many of today’s famous names were founded or legalised in the years after.' },
];

export interface BeerStyle {
  id: string;
  name: string;
  family: 'Lager' | 'Pale & IPA' | 'British ale' | 'Dark' | 'Wheat & Belgian' | 'Sour & wild' | 'Strong';
  abv: [number, number];
  ibu: [number, number];
  colour: 'straw' | 'gold' | 'amber' | 'copper' | 'brown' | 'black' | 'hazy';
  /** 0-5 */
  profile: { bitter: number; malt: number; hopAroma: number; body: number; sour: number; roast: number };
  description: string;
  aromas: string[];
  glass: string;
  servingTempC: [number, number];
  londonNote?: string;
  clues: string[]; // hardest first
}

export const beerStyles: BeerStyle[] = [
  { id: 'pilsner', name: 'Pilsner', family: 'Lager', abv: [4.4, 5.3], ibu: [25, 45], colour: 'straw',
    profile: { bitter: 3, malt: 2, hopAroma: 3, body: 2, sour: 0, roast: 0 },
    description: 'Crisp, pale lager with a firm, spicy hop bite. Born in Plzeň in 1842 and copied worldwide.',
    aromas: ['bread', 'cracker', 'spicy hops', 'grass'], glass: 'Tall pilsner glass', servingTempC: [4, 7],
    londonNote: 'Many London craft breweries now brew a house pils and lager alongside their IPAs.',
    clues: ['Fermented cold and slowly with bottom-fermenting yeast.', 'Saaz hops give its classic spicy aroma.', 'Named after a Czech city where it was first brewed in 1842.'] },
  { id: 'helles', name: 'Helles', family: 'Lager', abv: [4.7, 5.4], ibu: [16, 22], colour: 'gold',
    profile: { bitter: 1, malt: 3, hopAroma: 1, body: 2, sour: 0, roast: 0 },
    description: 'Munich’s soft, bready everyday lager: more malt, less bitterness than pilsner.',
    aromas: ['fresh bread', 'honey', 'light floral hops'], glass: 'Stein or mug', servingTempC: [5, 8],
    clues: ['Its name means "light" or "bright".', 'Brewed as Munich’s answer to pilsner in the 1890s.', 'The beer served by the litre at Bavarian beer halls.'] },
  { id: 'pale-ale', name: 'Pale Ale', family: 'Pale & IPA', abv: [4.4, 5.5], ibu: [28, 40], colour: 'gold',
    profile: { bitter: 3, malt: 3, hopAroma: 3, body: 2, sour: 0, roast: 0 },
    description: 'Balanced, drinkable, hop-forward ale. The American version swaps English earthiness for citrus and pine.',
    aromas: ['citrus', 'biscuit', 'pine', 'floral'], glass: 'Nonic pint', servingTempC: [7, 10],
    clues: ['Coke-fired kilns made its pale malt possible in the 1700s.', 'Its American cousin made Cascade hops famous.', 'Stronger, hoppier versions became the IPA.'] },
  { id: 'ipa', name: 'IPA', family: 'Pale & IPA', abv: [5.5, 7.5], ibu: [40, 70], colour: 'gold',
    profile: { bitter: 4, malt: 2, hopAroma: 5, body: 3, sour: 0, roast: 0 },
    description: 'India Pale Ale: strong, very hoppy pale ale. Modern IPAs range from bitter and piney West Coast to juicy and hazy.',
    aromas: ['grapefruit', 'pine', 'tropical fruit', 'resin'], glass: 'Tulip or IPA glass', servingTempC: [7, 10],
    londonNote: 'George Hodgson’s Bow Brewery in east London was shipping pale ale to India by the late 1700s, before Burton took over the trade.',
    clues: ['Its history involves long voyages on East India Company ships.', 'An east London brewery at Bow was an early shipper.', 'The modern craft beer movement made it the flagship style.'] },
  { id: 'neipa', name: 'Hazy IPA (NEIPA)', family: 'Pale & IPA', abv: [6, 7.5], ibu: [25, 50], colour: 'hazy',
    profile: { bitter: 2, malt: 2, hopAroma: 5, body: 4, sour: 0, roast: 0 },
    description: 'Juicy, cloudy, soft-bodied IPA with hops added late and in dry-hopping for huge aroma and low bitterness. Oats and wheat give a silky body.',
    aromas: ['mango', 'passion fruit', 'orange juice', 'peach'], glass: 'Teku or tulip', servingTempC: [6, 9],
    londonNote: 'Hazy pales and IPAs fill the fridges of nearly every London taproom; ask for the freshest can.',
    clues: ['It looks like fruit juice, on purpose.', 'Dry-hopping during fermentation is key to its aroma.', 'Named after a corner of the United States.'] },
  { id: 'dipa', name: 'Double IPA', family: 'Strong', abv: [7.5, 10], ibu: [60, 100], colour: 'gold',
    profile: { bitter: 4, malt: 3, hopAroma: 5, body: 4, sour: 0, roast: 0 },
    description: 'An IPA scaled up: more malt, more hops, more alcohol. Often sold in small cans to share.',
    aromas: ['tropical fruit', 'resin', 'candied citrus'], glass: 'Tulip', servingTempC: [8, 11],
    clues: ['Sometimes called imperial IPA.', 'Usually over 7.5% ABV.', 'Twice the hops of its parent style, so the name says.'] },
  { id: 'bitter', name: 'Best Bitter', family: 'British ale', abv: [3.8, 4.6], ibu: [25, 40], colour: 'amber',
    profile: { bitter: 3, malt: 3, hopAroma: 2, body: 2, sour: 0, roast: 0 },
    description: 'The classic British pub ale, best on cask: biscuity malt, earthy hops, low carbonation.',
    aromas: ['toffee', 'biscuit', 'earthy hops', 'marmalade'], glass: 'Nonic or dimpled pint', servingTempC: [11, 13],
    londonNote: 'Fuller’s London Pride, brewed at the Griffin Brewery in Chiswick, is one of the best-known British bitters.',
    clues: ['Served at cellar temperature, not ice cold.', 'Pulled through a handpump from a cask that is still conditioning.', 'Fuggle and East Kent Goldings are its classic hops.'] },
  { id: 'esb', name: 'ESB', family: 'British ale', abv: [4.6, 6.2], ibu: [30, 50], colour: 'copper',
    profile: { bitter: 3, malt: 4, hopAroma: 2, body: 3, sour: 0, roast: 1 },
    description: 'Extra Special Bitter: stronger, richer bitter with marmalade and toffee. Fuller’s of Chiswick made the name famous.',
    aromas: ['marmalade', 'toffee', 'dried fruit'], glass: 'Nonic pint', servingTempC: [10, 13],
    londonNote: 'The style name comes from a west London beer: Fuller’s ESB.',
    clues: ['A stronger take on a British pub classic.', 'Its initials stand for three words.', 'A Chiswick brewery made the name famous.'] },
  { id: 'mild', name: 'Mild', family: 'British ale', abv: [3, 3.8], ibu: [10, 25], colour: 'brown',
    profile: { bitter: 1, malt: 3, hopAroma: 1, body: 2, sour: 0, roast: 2 },
    description: 'Low-strength, malty, gently roasted ale that was once Britain’s most popular beer.',
    aromas: ['chocolate', 'caramel', 'nuts'], glass: 'Nonic pint', servingTempC: [11, 13],
    clues: ['"Mild" once meant fresh and young rather than weak.', 'Industrial workers drank it by the gallon.', 'Usually under 4% and lightly hopped.'] },
  { id: 'porter', name: 'Porter', family: 'Dark', abv: [4, 6.5], ibu: [20, 40], colour: 'black',
    profile: { bitter: 2, malt: 4, hopAroma: 1, body: 3, sour: 0, roast: 3 },
    description: 'London’s own dark beer: brown malt, chocolate, coffee and toffee. It powered the city’s giant 18th-century breweries.',
    aromas: ['chocolate', 'coffee', 'toffee', 'dark bread'], glass: 'Nonic pint', servingTempC: [10, 13],
    londonNote: 'Porter was born in early 18th-century London and named, the story goes, after the street and river porters who drank it.',
    clues: ['Its huge vats once held over a million litres.', 'Named after workers who carried goods across the city.', 'The first great London beer style, older than stout.'] },
  { id: 'stout', name: 'Stout', family: 'Dark', abv: [4, 7], ibu: [25, 45], colour: 'black',
    profile: { bitter: 3, malt: 3, hopAroma: 1, body: 3, sour: 0, roast: 5 },
    description: 'Roasted barley gives dry coffee and dark chocolate. Started as "stout porter": a stronger porter.',
    aromas: ['espresso', 'dark chocolate', 'roast', 'cream'], glass: 'Tulip pint', servingTempC: [8, 12],
    clues: ['Its name first meant "strong".', 'Unmalted roasted barley gives its dry roast.', 'A Dublin brewery made the dry version world famous.'] },
  { id: 'imperial-stout', name: 'Imperial Stout', family: 'Strong', abv: [8, 12], ibu: [50, 90], colour: 'black',
    profile: { bitter: 3, malt: 5, hopAroma: 1, body: 5, sour: 0, roast: 5 },
    description: 'Huge, warming, often barrel-aged. Bitter chocolate, dark fruit, liquorice.',
    aromas: ['dark fruit', 'liquorice', 'chocolate', 'bourbon barrel'], glass: 'Snifter', servingTempC: [12, 15],
    londonNote: 'London brewers made strong stouts for export to the Baltic and the Russian imperial court in the 1700s and 1800s.',
    clues: ['Best sipped from a snifter like brandy.', 'Its name links it to a royal court far to the east.', 'London brewers exported it across the Baltic.'] },
  { id: 'saison', name: 'Saison', family: 'Wheat & Belgian', abv: [5, 7], ibu: [20, 35], colour: 'gold',
    profile: { bitter: 2, malt: 2, hopAroma: 2, body: 2, sour: 1, roast: 0 },
    description: 'Dry, peppery, fruity farmhouse ale from Wallonia, brewed for seasonal farm workers.',
    aromas: ['pepper', 'lemon', 'clove', 'hay'], glass: 'Tulip', servingTempC: [7, 10],
    clues: ['Its name is French for "season".', 'Its yeast likes to ferment hot, which makes it peppery.', 'Brewed for farmhands in southern Belgium.'] },
  { id: 'hefeweizen', name: 'Hefeweizen', family: 'Wheat & Belgian', abv: [4.3, 5.6], ibu: [8, 15], colour: 'hazy',
    profile: { bitter: 1, malt: 2, hopAroma: 0, body: 3, sour: 0, roast: 0 },
    description: 'Bavarian wheat beer: cloudy, fluffy, with banana and clove from its yeast.',
    aromas: ['banana', 'clove', 'bubblegum', 'bread'], glass: 'Tall vase-shaped weizen glass', servingTempC: [6, 8],
    clues: ['At least half its grain is wheat.', 'Banana and clove come from the yeast, not added fruit.', '"Hefe" means yeast in German.'] },
  { id: 'sour', name: 'Sour / Gose', family: 'Sour & wild', abv: [3, 5], ibu: [5, 12], colour: 'hazy',
    profile: { bitter: 0, malt: 1, hopAroma: 1, body: 1, sour: 5, roast: 0 },
    description: 'Tart, refreshing beers soured with lactic bacteria. Gose adds salt and coriander; many modern sours add fruit.',
    aromas: ['lemon', 'yoghurt', 'fruit', 'salt'], glass: 'Teku or stemmed glass', servingTempC: [4, 8],
    londonNote: 'Fruit sours are a taproom staple across London, and some breweries age wild beers in wine barrels.',
    clues: ['Lactobacillus does the work here.', 'One version is brewed with salt and coriander.', 'Pucker up: acidity is the point.'] },
  { id: 'lambic', name: 'Lambic & Gueuze', family: 'Sour & wild', abv: [5, 8], ibu: [0, 10], colour: 'gold',
    profile: { bitter: 0, malt: 1, hopAroma: 0, body: 2, sour: 5, roast: 0 },
    description: 'Spontaneously fermented beers from the Senne valley near Brussels, aged in oak. Gueuze blends young and old lambic.',
    aromas: ['barnyard', 'lemon', 'green apple', 'oak'], glass: 'Gueuze tumbler or flute', servingTempC: [8, 12],
    clues: ['No yeast is added: wild microbes from the air ferment it.', 'Brewed only in the cooler months.', 'Its home is the region around Brussels.'] },
  { id: 'barleywine', name: 'Barleywine', family: 'Strong', abv: [8, 12], ibu: [35, 100], colour: 'copper',
    profile: { bitter: 3, malt: 5, hopAroma: 2, body: 5, sour: 0, roast: 1 },
    description: 'As strong as wine, rich with toffee, dried fruit and sherry notes. Ages well for years.',
    aromas: ['toffee', 'dried fruit', 'sherry', 'marmalade'], glass: 'Snifter', servingTempC: [12, 15],
    clues: ['Its name compares it to the fruit of the vine.', 'Some are laid down like vintage port.', 'Usually 8 to 12% ABV.'] },
  { id: 'table', name: 'Table Beer', family: 'Pale & IPA', abv: [2.5, 3.5], ibu: [15, 30], colour: 'straw',
    profile: { bitter: 2, malt: 1, hopAroma: 3, body: 1, sour: 0, roast: 0 },
    description: 'Light, hoppy, low-alcohol beer for long sessions. A London craft favourite.',
    aromas: ['citrus', 'grass', 'light malt'], glass: 'Tumbler', servingTempC: [5, 8],
    londonNote: 'The Kernel’s Table Beer, from a Bermondsey railway arch, helped make the style a London craft staple.',
    clues: ['Light enough to have with lunch.', 'Usually under 3.5%.', 'A Bermondsey brewery helped revive it.'] },
];

export const beerCards: Card[] = [
  { id: 'b-four', level: 1, tags: ['ingredients'], title: 'Four ingredients',
    body: 'Malt gives sugar, colour and body. Hops give bitterness and aroma. Yeast turns sugar into alcohol and adds fruit or spice. Water, often overlooked, shapes the whole thing: London’s hard water suited dark porters.' },
  { id: 'b-ale-lager', level: 1, tags: ['ingredients'], title: 'Ale versus lager',
    body: 'The difference is the yeast. Ale yeast ferments warm and quickly, giving fruity flavours. Lager yeast ferments cold and slowly, giving clean, crisp beer.' },
  { id: 'b-numbers', level: 1, tags: ['tasting'], title: 'ABV, IBU, EBC',
    body: 'ABV is alcohol by volume. IBU (International Bitterness Units) measures bitterness from hops, roughly 10 for a wheat beer and 60 plus for an IPA. EBC or SRM measures colour, from pale straw to black.' },
  { id: 'b-cask', level: 1, tags: ['serving'], title: 'Cask ale',
    body: 'Cask ale finishes conditioning in the pub cellar and is pulled by handpump, unfiltered and unpasteurised, at about 11 to 13°C. Softer carbonation lets malt and hops show. CAMRA, founded in 1971, campaigned to save it.' },
  { id: 'b-fresh', level: 1, tags: ['serving'], title: 'Freshness matters for hops',
    body: 'Hop aroma fades within weeks. Check the canning date on IPAs and drink them fresh and cold-stored. Stouts and barleywines, by contrast, can improve with age.' },
  { id: 'b-glass', level: 2, tags: ['serving'], title: 'Why glass shape matters',
    body: 'A tulip or teku traps aroma above the beer; a straight pint lets it go. Rinse the glass with cold water first and pour to leave a finger of head, which carries aroma.' },
  { id: 'b-hops-uk', level: 2, tags: ['hops'], title: 'English hops',
    body: 'Fuggle and East Kent Goldings give earthy, spicy, marmalade and honey notes, the backbone of British bitters. Kent was once covered in hop gardens and oast houses where hops were dried.' },
  { id: 'b-hops-new', level: 2, tags: ['hops'], title: 'New World hops',
    body: 'American Cascade (grapefruit), Citra (tropical, lime), Mosaic (berry, mango) and Simcoe (pine, passion fruit), Australian Galaxy (passion fruit) and New Zealand Nelson Sauvin (white wine, gooseberry) drive the modern IPA.' },
  { id: 'b-dryhop', level: 2, tags: ['hops'], title: 'Dry hopping',
    body: 'Hops boiled early give bitterness; hops added late or after fermentation (dry hopping) give aroma without much bitterness. Hazy IPAs are dry-hopped heavily, sometimes more than once.' },
  { id: 'b-off', level: 3, tags: ['tasting'], title: 'Spotting off-flavours',
    body: 'Butterscotch can mean diacetyl, a fermentation fault. Wet cardboard means oxidised beer. Skunky aroma means light-struck hops, from clear or green bottles left in the sun.' },
  { id: 'b-flood', level: 1, tags: ['history'], title: 'The London Beer Flood',
    body: 'On 17 October 1814 a huge vat of porter burst at the Horse Shoe Brewery on Tottenham Court Road. Over a million litres flooded the streets of St Giles and eight people died.' },
  { id: 'b-porter-scale', level: 2, tags: ['history'], title: 'Porter built industrial brewing',
    body: 'Porter improved with age, so London brewers built ever larger vats and breweries. By the late 1700s the city’s porter breweries were among the biggest industrial businesses in the world.' },
  { id: 'b-truman', level: 2, tags: ['history'], title: 'Brick Lane’s Black Eagle',
    body: 'Truman’s Black Eagle Brewery on Brick Lane was one of London’s largest. It closed in 1989; the Truman’s name was revived as a new brewery in 2010 and the old site is now the Old Truman Brewery.' },
  { id: 'b-griffin', level: 2, tags: ['history'], title: 'The Griffin Brewery',
    body: 'Beer has been brewed on the Chiswick riverside site of Fuller’s Griffin Brewery for centuries. Fuller’s sold its beer business to Asahi in 2019; the brewery still runs tours.' },
  { id: 'b-mile', level: 1, tags: ['london'], title: 'The Bermondsey Beer Mile',
    body: 'A string of brewery taprooms in railway arches between London Bridge and South Bermondsey. It grew after The Kernel opened under an arch in 2009. Most taps open on Saturdays; check before you go.' },
  { id: 'b-boom', level: 1, tags: ['london'], title: 'London’s craft boom',
    body: 'In the early 2000s London had only a handful of breweries. By the late 2010s there were over a hundred. The London Brewers Alliance, founded in 2010, brings many of them together.' },
  { id: 'b-passport', level: 1, tags: ['london'], title: 'The Beer Passport',
    body: 'Beer Passport is a pocket book of 80+ London taprooms. You collect a stamp and a discount at each one. Dram & Draught’s passport tracks your visits alongside it.' },
];

export interface Fact { text: string; topic: 'whisky' | 'beer' }
export const facts: Fact[] = [
  { topic: 'whisky', text: 'Whisky comes from the Gaelic "uisge beatha", water of life.' },
  { topic: 'whisky', text: 'Scotch is spelt whisky; Irish and most American is whiskey.' },
  { topic: 'whisky', text: 'Three years in oak is the legal minimum for Scotch; most single malts are bottled far older.' },
  { topic: 'whisky', text: 'Once bottled, whisky stops ageing. A 12 year old bottled in 1990 is still a 12 year old.' },
  { topic: 'whisky', text: 'Campbeltown once had around 30 distilleries. Today it has three.' },
  { topic: 'whisky', text: 'Islay’s ten distilleries serve an island of about 3,000 people.' },
  { topic: 'whisky', text: 'Most Scotch casks are second-hand: US law requires new oak for bourbon, so used barrels cross the Atlantic.' },
  { topic: 'whisky', text: 'Orkney peat has little wood in it, because the islands have so few trees.' },
  { topic: 'whisky', text: 'Copper in stills removes sulphur compounds; more copper contact means lighter spirit.' },
  { topic: 'beer', text: 'Porter was London’s first great beer style, in the early 1700s.' },
  { topic: 'beer', text: 'In 1814 a burst vat flooded St Giles with over a million litres of porter.' },
  { topic: 'beer', text: 'Hops are a cousin of cannabis: both belong to the Cannabaceae family.' },
  { topic: 'beer', text: 'Cask ale is served at 11 to 13°C: cool, not ice cold.' },
  { topic: 'beer', text: 'Lambic is fermented by wild yeast that drifts in through the brewery’s open windows.' },
  { topic: 'beer', text: 'The Kernel opened in a Bermondsey railway arch in 2009 and started what became the Beer Mile.' },
  { topic: 'beer', text: 'East Kent Goldings has protected geographical status, like Champagne.' },
];

export interface Flavour { id: string; label: string; family: string; colour: string }
export const flavourWheel: { whisky: Flavour[]; beer: Flavour[] } = {
  whisky: [
    { id: 'smoke', label: 'Smoky / peaty', family: 'Peat', colour: '#6b5b53' },
    { id: 'medicinal', label: 'Medicinal / iodine', family: 'Peat', colour: '#7d8c8a' },
    { id: 'maritime', label: 'Salty / maritime', family: 'Coast', colour: '#4a8fb8' },
    { id: 'fruit', label: 'Fresh fruit', family: 'Fruit', colour: '#8fbf4c' },
    { id: 'dried', label: 'Dried fruit', family: 'Fruit', colour: '#9b4a5e' },
    { id: 'citrus', label: 'Citrus', family: 'Fruit', colour: '#e8c22e' },
    { id: 'floral', label: 'Floral / grassy', family: 'Floral', colour: '#c58fd6' },
    { id: 'honey', label: 'Honey / vanilla', family: 'Sweet', colour: '#e3a63b' },
    { id: 'toffee', label: 'Toffee / caramel', family: 'Sweet', colour: '#b77834' },
    { id: 'spice', label: 'Spice / pepper', family: 'Spice', colour: '#c0623f' },
    { id: 'wood', label: 'Oak / woody', family: 'Wood', colour: '#8a6240' },
    { id: 'nutty', label: 'Nutty / malty', family: 'Cereal', colour: '#c9a46a' },
  ],
  beer: [
    { id: 'bitter', label: 'Bitter', family: 'Hops', colour: '#6b9e3f' },
    { id: 'citrus', label: 'Citrus', family: 'Hops', colour: '#e8c22e' },
    { id: 'tropical', label: 'Tropical', family: 'Hops', colour: '#f08a24' },
    { id: 'pine', label: 'Pine / resin', family: 'Hops', colour: '#3f7a5a' },
    { id: 'bready', label: 'Bready / biscuit', family: 'Malt', colour: '#d4a96a' },
    { id: 'caramel', label: 'Caramel / toffee', family: 'Malt', colour: '#b77834' },
    { id: 'roast', label: 'Roast / coffee', family: 'Malt', colour: '#4a3428' },
    { id: 'sour', label: 'Sour / tart', family: 'Acid', colour: '#d94f70' },
    { id: 'fruity', label: 'Fruity esters', family: 'Yeast', colour: '#c45a8a' },
    { id: 'spicy', label: 'Spicy / peppery', family: 'Yeast', colour: '#c0623f' },
    { id: 'body', label: 'Full body', family: 'Mouthfeel', colour: '#8a6bbf' },
    { id: 'crisp', label: 'Crisp / dry', family: 'Mouthfeel', colour: '#7fb8d6' },
  ],
};

export interface Experience {
  id: string;
  kind: 'tour' | 'trail' | 'brew' | 'walk';
  drink: 'whisky' | 'beer';
  name: string;
  where: string;
  summary: string;
  url: string;
}

// Links go to the provider; prices and dates change, so the site says "check before booking".
export const experiences: Experience[] = [
  { id: 'malt-trail', kind: 'trail', drink: 'whisky', name: 'Malt Whisky Trail', where: 'Speyside',
    summary: 'Eight distilleries and the Speyside Cooperage on one signed route, including the preserved Dallas Dhu.',
    url: 'https://maltwhiskytrail.com/' },
  { id: 'hebridean-trail', kind: 'trail', drink: 'whisky', name: 'Hebridean Whisky Trail', where: 'West coast islands',
    summary: 'Island-hopping by ferry between distilleries from Islay and Jura to Skye, Raasay, Harris and Lewis.',
    url: 'https://www.hebrideanwhisky.com/' },
  { id: 'swa-tours', kind: 'tour', drink: 'whisky', name: 'Distillery visitor centres', where: 'Across Scotland',
    summary: 'Over 70 Scotch whisky visitor centres, listed with a map by the Scotch Whisky Association.',
    url: 'https://www.scotch-whisky.org.uk/discover-scotch/tours-trails-and-tourism' },
  { id: 'visitscotland', kind: 'tour', drink: 'whisky', name: 'VisitScotland distillery guide', where: 'Across Scotland',
    summary: 'Region-by-region guide to visiting distilleries, with warehouse tastings and island tips.',
    url: 'https://www.visitscotland.com/things-to-do/food-drink/whisky/distilleries' },
  { id: 'beer-mile', kind: 'walk', drink: 'beer', name: 'Bermondsey Beer Mile', where: 'Bermondsey, SE1/SE16',
    summary: 'Railway-arch taprooms from London Bridge to South Bermondsey. Best on a Saturday; pace yourself with thirds.',
    url: 'https://www.openstreetmap.org/#map=15/51.4975/-0.0700' },
  { id: 'beer-passport', kind: 'walk', drink: 'beer', name: 'Beer Passport', where: 'London-wide',
    summary: 'Pocket passport to 80+ London brewery taprooms with a stamp and discount at each. Endorsed by the London Brewers Alliance.',
    url: 'https://www.beerpassport.co.uk/' },
  { id: 'griffin', kind: 'tour', drink: 'beer', name: 'Griffin Brewery tour', where: 'Chiswick, W4',
    summary: 'Tours of the historic riverside brewery behind London Pride and ESB.',
    url: 'https://www.fullers.co.uk/' },
  { id: 'london-beer-lab', kind: 'brew', drink: 'beer', name: 'London Beer Lab brew day', where: 'Brixton, SW9',
    summary: 'Brew your own batch in a small group over about five hours and take the bottles home.',
    url: 'https://www.londonbeerlab.com/' },
  { id: 'sambrooks', kind: 'brew', drink: 'beer', name: 'Sambrook’s Brew School', where: 'Wandsworth, SW18',
    summary: 'Brewing courses and brewery experiences at the Ram Brewery site in Wandsworth.',
    url: 'https://www.sambrooksbrewery.co.uk/' },
  { id: 'brewhouse-kitchen', kind: 'brew', drink: 'beer', name: 'Brewhouse & Kitchen brewer day', where: 'Several London sites',
    summary: 'A day with the brewer: mash in, learn the process, lunch and a mini keg to take home.',
    url: 'https://brewhouseandkitchen.com/' },
];

export interface Retailer { id: string; name: string; drinks: ('whisky' | 'beer')[]; search: string }
// Search links only: no prices are scraped or shown, and no affiliate tags are set yet.
export const retailers: Retailer[] = [
  { id: 'amazon', name: 'Amazon UK', drinks: ['whisky', 'beer'], search: 'https://www.amazon.co.uk/s?k=' },
  { id: 'twe', name: 'The Whisky Exchange', drinks: ['whisky'], search: 'https://www.thewhiskyexchange.com/search?q=' },
  { id: 'mom', name: 'Master of Malt', drinks: ['whisky'], search: 'https://www.masterofmalt.com/search/?q=' },
  { id: 'beerhawk', name: 'Beer Hawk', drinks: ['beer'], search: 'https://www.beerhawk.co.uk/catalogsearch/result/?q=' },
  { id: 'beermerchants', name: 'Beer Merchants', drinks: ['beer'], search: 'https://www.beermerchants.com/search?q=' },
];

export interface Level { min: number; name: string; blurb: string }
export const levels: Level[] = [
  { min: 0, name: 'Curious Sipper', blurb: 'Every expert started with one glass.' },
  { min: 150, name: 'Keen Taster', blurb: 'You can tell a sherry cask from a bourbon one.' },
  { min: 400, name: 'Enthusiast', blurb: 'Regions and styles are falling into place.' },
  { min: 900, name: 'Connoisseur', blurb: 'You nose before you sip, and you know why.' },
  { min: 1800, name: 'Cask Master', blurb: 'Blind, you could place a dram on the map.' },
];
