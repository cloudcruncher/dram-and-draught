// Client helpers shared by the Tasting and Start pages: profile items, recommendations,
// and the tasted / thumbs controls.
import { bottles, topBeers, whiskyAxes } from "../data/tasting";
import { beerStyles } from "../data/knowledge";
import {
  getState,
  isTasted,
  setTasted,
  getVerdict,
  setVerdict,
  base,
} from "./state";
import type { TasteKind } from "./state";
import { nearest, targetFromVerdicts, closestLiked } from "./recommend";
import type { Item, Profile } from "./recommend";

export const beerAxes = [
  "bitter",
  "malt",
  "hopAroma",
  "body",
  "sour",
  "roast",
] as const;
export const axesFor = (k: TasteKind): readonly string[] =>
  k === "whisky" ? whiskyAxes : beerAxes;

export interface TasteItem extends Item {
  kind: TasteKind;
  sub: string;
}

const styleProfile = new Map(
  beerStyles.map((s) => [s.id, s.profile as unknown as Profile]),
);

export const items: Record<TasteKind, TasteItem[]> = {
  whisky: bottles.map((b) => ({
    kind: "whisky",
    id: b.id,
    name: b.name,
    tier: b.tier,
    sub: `${b.kind ?? b.region} · ${b.cask}`,
    profile: b.profile as unknown as Profile,
  })),
  beer: topBeers.map((b) => ({
    kind: "beer",
    id: b.id,
    name: `${b.brewery} ${b.name}`,
    tier: b.tier,
    sub: `#${b.rank} · ${b.style}`,
    profile: styleProfile.get(b.styleId) ?? {},
  })),
};

export const findItem = (k: TasteKind, id: string): TasteItem | undefined =>
  items[k].find((i) => i.id === id);

export interface Rec {
  item: TasteItem;
  because: TasteItem | null;
}

/** Picks from your thumbs-up (and away from thumbs-down). Empty until something is liked. */
export function recsFromVerdicts(k: TasteKind, n = 3): Rec[] {
  const s = getState();
  const tasted = new Set(s.tasted[k]);
  const liked = items[k].filter(
    (i) => tasted.has(i.id) && getVerdict(k, i.id) === "up",
  );
  const disliked = items[k].filter(
    (i) => tasted.has(i.id) && getVerdict(k, i.id) === "down",
  );
  const target = targetFromVerdicts(
    liked.map((i) => i.profile),
    disliked.map((i) => i.profile),
    axesFor(k),
  );
  if (!target) return [];
  return nearest(target, items[k], axesFor(k), tasted, n).map((item) => ({
    item,
    because: closestLiked(item, liked, axesFor(k)),
  }));
}

export function recsFromProfile(
  k: TasteKind,
  target: Profile,
  n = 3,
): TasteItem[] {
  return nearest(
    target,
    items[k],
    axesFor(k),
    new Set(getState().tasted[k]),
    n,
  );
}

export const journalLink = (k: TasteKind, name: string): string =>
  `${base("journal/")}?type=${k}&name=${encodeURIComponent(name)}`;

/** A "Tasted" toggle plus 👍/👎 for one drink. Re-renders itself on any `dd:taste` event. */
export function tasteControls(
  k: TasteKind,
  id: string,
  label: string,
): HTMLElement {
  const box = document.createElement("span");
  box.className = "taste-ctl";
  const tb = document.createElement("button");
  tb.type = "button";
  tb.className = "btn sm ghost";
  const up = document.createElement("button");
  const down = document.createElement("button");
  for (const [b, v, txt] of [
    [up, "up", "👍"],
    [down, "down", "👎"],
  ] as const) {
    b.type = "button";
    b.className = "chip thumb";
    b.textContent = txt;
    b.setAttribute(
      "aria-label",
      `${v === "up" ? "Liked" : "Not for me"}: ${label}`,
    );
    b.addEventListener("click", () =>
      setVerdict(k, id, getVerdict(k, id) === v ? null : v),
    );
  }
  tb.setAttribute("aria-label", `Tasted: ${label}`);
  tb.addEventListener("click", () => setTasted(k, id, !isTasted(k, id)));
  const paint = () => {
    const on = isTasted(k, id);
    tb.textContent = on ? "Tasted ✓" : "Mark tasted";
    tb.setAttribute("aria-pressed", String(on));
    tb.classList.toggle("on", on);
    const v = getVerdict(k, id);
    up.hidden = down.hidden = !on;
    up.setAttribute("aria-pressed", String(v === "up"));
    down.setAttribute("aria-pressed", String(v === "down"));
  };
  paint();
  // Pages that re-render (Compare) drop old controls: unhook once detached.
  const onTaste = () => {
    if (!box.isConnected) {
      window.removeEventListener("dd:taste", onTaste);
      return;
    }
    paint();
  };
  window.addEventListener("dd:taste", onTaste);
  box.append(tb, up, down);
  return box;
}
