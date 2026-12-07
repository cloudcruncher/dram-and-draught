// Drawn drink art (our own work, no licence to track): a beer in its style's glass and colour,
// and a whisky bottle in its typical colour when no free photo of the bottle exists.
// Returns SVG markup built only from the fixed tables below, safe for set:html.

export type BeerColour =
  "straw" | "gold" | "amber" | "copper" | "brown" | "black" | "hazy";
export type WhiskyColour = "pale" | "gold" | "amber" | "deep" | "mahogany";

export const beerHex: Record<BeerColour, string> = {
  straw: "#f2dc7a",
  gold: "#e0a62a",
  amber: "#c27a1c",
  copper: "#a5521b",
  brown: "#5e3419",
  black: "#1c120d",
  hazy: "#eab54a",
};
export const whiskyHex: Record<WhiskyColour, string> = {
  pale: "#efd78a",
  gold: "#dfae48",
  amber: "#c4842c",
  deep: "#9c561d",
  mahogany: "#6a2f13",
};

type Shape = "pint" | "pilsner" | "tulip" | "weizen" | "mug" | "tumbler";

/** Glass outline paths in a 60x100 box; `top` is where the beer meets the foam. */
const glasses: Record<
  Shape,
  { path: string; top: number; rim: number; extra?: string }
> = {
  pint: { path: "M13 8 L47 8 L48 22 L42 94 L18 94 L12 22 Z", top: 20, rim: 8 },
  pilsner: {
    path: "M19 6 L41 6 L35 88 L37 94 L23 94 L25 88 Z",
    top: 18,
    rim: 6,
  },
  tulip: {
    path: "M17 10 C13 26 13 44 27 54 L28 86 L19 92 L41 92 L32 86 L33 54 C47 44 47 26 43 10 Z",
    top: 20,
    rim: 10,
  },
  weizen: {
    path: "M20 6 C14 22 17 36 23 46 C26 54 23 74 23 94 L37 94 C37 74 34 54 37 46 C43 36 46 22 40 6 Z",
    top: 16,
    rim: 6,
  },
  mug: {
    path: "M10 14 L42 14 L42 94 L10 94 Z",
    top: 26,
    rim: 14,
    extra:
      '<path d="M42 32 C56 32 56 70 42 70" fill="none" stroke="currentColor" stroke-width="4" opacity=".55"/>',
  },
  tumbler: { path: "M13 34 L47 34 L44 94 L16 94 Z", top: 42, rim: 34 },
};

/** Map the style guide's free-text glass ("Nonic pint", "Teku or tulip", ...) to a drawn shape. */
export function glassShape(glass: string): Shape {
  const g = glass.toLowerCase();
  if (g.includes("pilsner")) return "pilsner";
  if (g.includes("weizen")) return "weizen";
  if (g.includes("stein") || g.includes("mug")) return "mug";
  if (g.startsWith("tumbler") || g.includes("gueuze")) return "tumbler";
  if (/snifter|teku|tulip(?! pint)|stemmed|ipa glass/.test(g)) return "tulip";
  return "pint";
}

/** "Tulip or IPA glass" -> "tulip or IPA glass", for use mid-sentence. */
export const midSentence = (s: string): string => s.charAt(0).toLowerCase() + s.slice(1);

let seq = 0;
const uid = (p: string) => `${p}${(++seq).toString(36)}`;

/** A glass of beer: colour from the style, foam darker on dark beers, cloudy when hazy. */
export function beerGlassSvg(
  colour: BeerColour,
  glass: string,
  label: string,
): string {
  const g = glasses[glassShape(glass)];
  const id = uid("bg");
  const dark = colour === "black" || colour === "brown";
  const foam = dark ? "#e8d2ae" : "#fffaf0";
  const fill = beerHex[colour] ?? beerHex.gold;
  // Hazy beers are opaque: a soft lighter cloud instead of the clear highlight and bubbles.
  const body =
    colour === "hazy"
      ? `<rect x="0" y="0" width="60" height="100" fill="url(#${id}h)"/>`
      : `<rect x="15" y="${g.top}" width="5" height="${94 - g.top}" fill="#fff" opacity=".22"/>` +
        (dark
          ? ""
          : `<g fill="#fff" opacity=".55"><circle cx="34" cy="70" r="1"/><circle cx="29" cy="56" r=".8"/><circle cx="36" cy="44" r=".9"/><circle cx="31" cy="82" r=".7"/></g>`);
  return (
    `<svg class="drink-art" viewBox="0 0 60 100" role="img" aria-label="${esc(label)}">` +
    `<defs><clipPath id="${id}"><path d="${g.path}"/></clipPath>` +
    (colour === "hazy"
      ? `<radialGradient id="${id}h" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="#fbe3a0" stop-opacity=".75"/><stop offset="1" stop-color="#fbe3a0" stop-opacity="0"/></radialGradient>`
      : "") +
    `</defs><g clip-path="url(#${id})">` +
    `<rect x="0" y="${g.top}" width="60" height="${100 - g.top}" fill="${fill}"/>${body}` +
    `<rect x="0" y="${g.rim - 1}" width="60" height="${g.top - g.rim + 1}" fill="${foam}"/></g>` +
    `<path d="${g.path}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" opacity=".55"/>` +
    `${g.extra ?? ""}</svg>`
  );
}

/** A plain malt bottle filled to the shoulder with whisky of the given typical colour. */
export function whiskyBottleSvg(colour: WhiskyColour, label: string): string {
  const id = uid("wb");
  const path =
    "M25 4 L35 4 L35 22 C35 30 46 32 46 42 L46 94 C46 96 45 97 43 97 L17 97 C15 97 14 96 14 94 L14 42 C14 32 25 30 25 22 Z";
  const fill = whiskyHex[colour] ?? whiskyHex.amber;
  return (
    `<svg class="drink-art" viewBox="0 0 60 100" role="img" aria-label="${esc(label)}">` +
    `<defs><clipPath id="${id}"><path d="${path}"/></clipPath></defs>` +
    `<g clip-path="url(#${id})"><rect x="0" y="36" width="60" height="64" fill="${fill}"/>` +
    `<rect x="17" y="40" width="4" height="54" fill="#fff" opacity=".25"/></g>` +
    `<rect x="24" y="2" width="12" height="7" rx="1.5" fill="currentColor" opacity=".7"/>` +
    `<rect x="16" y="56" width="28" height="24" rx="1.5" fill="#fffaf0" stroke="currentColor" stroke-width=".8" opacity=".92"/>` +
    `<path d="M21 64 H39 M23 70 H37" stroke="currentColor" stroke-width="1.2" opacity=".45"/>` +
    `<path d="${path}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" opacity=".55"/></svg>`
  );
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
