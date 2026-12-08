// Flavour maps: each drink's 0-5 profile folded onto two plain-English axes, so a whole shelf
// fits on one chart. Pure functions (no DOM, no storage) so they are easy to test.
import type { Profile } from "./recommend.ts";

export type MapKind = "whisky" | "beer";

export interface MapAxis {
  /** Words at the low and high ends */
  low: string;
  high: string;
  /** One line on how the score is worked out, shown under the chart */
  how: string;
}

export interface MapSpec {
  x: MapAxis;
  y: MapAxis;
  /** Corner names: [low x/high y, high x/high y, low x/low y, high x/low y] */
  corners: [string, string, string, string];
}

export const mapSpecs: Record<MapKind, MapSpec> = {
  whisky: {
    x: {
      low: "Delicate",
      high: "Smoky",
      how: "smoke, with a little weight for coastal salt",
    },
    y: { low: "Light", high: "Rich", how: "body, plus sweetness and spice, relative to the shelf" },
    corners: [
      "Rich & mellow",
      "Rich & smoky",
      "Light & fresh",
      "Light & smoky",
    ],
  },
  beer: {
    x: { low: "Pale", high: "Dark", how: "roast, plus malt" },
    y: { low: "Soft", high: "Bitter & hoppy", how: "bitterness and hop aroma" },
    corners: [
      "Pale & hoppy",
      "Dark & bitter",
      "Pale & gentle",
      "Dark & smooth",
    ],
  },
};

const v = (p: Profile, k: string) => p[k] ?? 0;
const clamp = (n: number) => Math.min(5, Math.max(0, n));
const round1 = (n: number) => Math.round(n * 10) / 10;

/** Position on the map, both coordinates 0-5. */
export function mapPoint(kind: MapKind, p: Profile): { x: number; y: number } {
  if (kind === "whisky") {
    return {
      x: round1(clamp((3 * v(p, "smoke") + v(p, "maritime")) / 4)),
      // Richness lands between about 1.5 and 4.5 on a real shelf, so stretch that band to the
      // full chart: 3.0 (a mid-weight dram) sits on the midline.
      y: round1(
        clamp(((2 * v(p, "body") + v(p, "sweet") + v(p, "spice")) / 4 - 1.5) * (5 / 3)),
      ),
    };
  }
  return {
    x: round1(clamp((2 * v(p, "roast") + v(p, "malt")) / 3)),
    y: round1(clamp((v(p, "bitter") + v(p, "hopAroma")) / 2)),
  };
}

/** Which corner a point sits nearest, by quadrant (the midpoint 2.5 counts as the high side). */
export function cornerOf(kind: MapKind, pt: { x: number; y: number }): string {
  const c = mapSpecs[kind].corners;
  const right = pt.x >= 2.5;
  const top = pt.y >= 2.5;
  return top ? (right ? c[1] : c[0]) : right ? c[3] : c[2];
}

export interface Placed<T> {
  item: T;
  /** True position, 0-5 */
  x: number;
  y: number;
  /** Drawn position after nudging apart drinks that share a spot */
  dx: number;
  dy: number;
}

/**
 * Drinks with the same position are fanned out on the upper half of a small circle around it
 * (radius `r`, in map units; never below the shared spot, so a drink on a midline stays on the
 * side `cornerOf` names) so every dot stays visible and clickable. Order within a group follows input order, so
 * the layout is stable between renders.
 */
export function spread<T>(
  points: { item: T; x: number; y: number }[],
  r = 0.22,
): Placed<T>[] {
  const groups = new Map<string, { item: T; x: number; y: number }[]>();
  for (const pt of points) {
    const key = `${pt.x},${pt.y}`;
    const g = groups.get(key);
    if (g) g.push(pt);
    else groups.set(key, [pt]);
  }
  const out: Placed<T>[] = [];
  for (const g of groups.values()) {
    g.forEach((pt, i) => {
      if (g.length === 1) {
        out.push({ ...pt, dx: pt.x, dy: pt.y });
        return;
      }
      // 30° to 150°: above the spot and staggered in height, so names have room.
      const a = Math.PI / 6 + ((2 * Math.PI) / 3) * (i / (g.length - 1));
      out.push({
        ...pt,
        dx: pt.x + Math.cos(a) * r,
        dy: pt.y + Math.sin(a) * r,
      });
    });
  }
  return out;
}

/**
 * Push drawn dots apart until no two are closer than `gap` (map units), or `rounds` run out.
 * Deterministic: no randomness, fixed order. Dots stay within -0.2..5.2.
 */
export function relax<T>(
  placed: Placed<T>[],
  gap = 0.26,
  rounds = 60,
): Placed<T>[] {
  const out = placed.map((p) => ({ ...p }));
  const lim = (n: number) => Math.min(5.2, Math.max(-0.2, n));
  for (let r = 0; r < rounds; r++) {
    let moved = false;
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        const a = out[i]!;
        const b = out[j]!;
        let ex = b.dx - a.dx;
        let ey = b.dy - a.dy;
        let d = Math.hypot(ex, ey);
        if (d >= gap - 1e-9) continue;
        if (d < 1e-9) {
          // Same spot: split sideways by index so the result never depends on chance.
          ex = 1;
          ey = 0;
          d = 1;
        }
        const push = (gap - Math.hypot(b.dx - a.dx, b.dy - a.dy)) / 2;
        const ux = ex / d;
        const uy = ey / d;
        a.dx = lim(a.dx - ux * push);
        a.dy = lim(a.dy - uy * push);
        b.dx = lim(b.dx + ux * push);
        b.dy = lim(b.dy + uy * push);
        moved = true;
      }
    }
    if (!moved) break;
  }
  return out;
}

/** Nearest neighbours on the map (by true position), closest first, excluding the item itself. */
export function mapNeighbours<T extends { id: string }>(
  of: Placed<T>,
  all: Placed<T>[],
  n = 3,
): Placed<T>[] {
  return all
    .filter((o) => o.item.id !== of.item.id)
    .map((o) => ({ o, d: Math.hypot(o.x - of.x, o.y - of.y) }))
    .sort((a, z) => a.d - z.d)
    .slice(0, n)
    .map(({ o }) => o);
}

export type LabelSide = "right" | "left" | "above" | "below" | "aboveEnd";
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** The box a label of width `w`, height `h` takes on `side` of a dot at (cx, cy) with radius r. */
export function labelBox(
  side: LabelSide,
  cx: number,
  cy: number,
  r: number,
  w: number,
  h: number,
): Box {
  const pad = 4;
  switch (side) {
    case "right":
      return { x: cx + r + pad, y: cy - h / 2, w, h };
    case "left":
      return { x: cx - r - pad - w, y: cy - h / 2, w, h };
    case "above":
      return { x: cx - w / 2, y: cy - r - pad - h, w, h };
    case "below":
      return { x: cx - w / 2, y: cy + r + pad, w, h };
    case "aboveEnd":
      // Above, ending at the dot's right edge: for dots hard against the right of the chart.
      return { x: cx + r - w, y: cy - r - pad - h, w, h };
  }
}

/**
 * Greedy label placement in screen units: for each dot (in the given order) take the first of
 * right, left, above, below, above-end whose box stays inside `bounds` and clears every dot and every label
 * placed so far. Null when no side is clear: the name then shows on hover and focus only.
 */
export function placeLabels(
  dots: { cx: number; cy: number; r: number; w: number; h: number }[],
  bounds: Box,
): (LabelSide | null)[] {
  const taken: Box[] = dots.map((d) => ({
    x: d.cx - d.r,
    y: d.cy - d.r,
    w: d.r * 2,
    h: d.r * 2,
  }));
  const inside = (b: Box) =>
    b.x >= bounds.x &&
    b.y >= bounds.y &&
    b.x + b.w <= bounds.x + bounds.w &&
    b.y + b.h <= bounds.y + bounds.h;
  return dots.map((d, i) => {
    for (const side of ["right", "left", "above", "below", "aboveEnd"] as const) {
      const b = labelBox(side, d.cx, d.cy, d.r, d.w, d.h);
      if (!inside(b)) continue;
      if (taken.some((t, j) => j !== i && overlaps(b, t))) continue;
      taken.push(b);
      return side;
    }
    return null;
  });
}
