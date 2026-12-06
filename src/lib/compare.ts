// Side-by-side comparison of 2-3 drinks on their 0-5 profiles: what differs, what they share,
// and which bottle to try next. Pure functions (no DOM, no storage) so they are easy to test.
import { nearest, targetFromVerdicts } from "./recommend.ts";
import type { Item, Profile } from "./recommend.ts";

export const MAX_COMPARE = 3;

/** Comparative wording per axis ("smokier"), plus the plain noun for summaries. */
export const axisWords: Record<string, { more: string; noun: string }> = {
  smoke: { more: "smokier", noun: "smoke" },
  fruit: { more: "fruitier", noun: "fruit" },
  sweet: { more: "sweeter", noun: "sweetness" },
  spice: { more: "spicier", noun: "spice" },
  maritime: { more: "more coastal", noun: "coastal salt" },
  body: { more: "fuller-bodied", noun: "body" },
  bitter: { more: "more bitter", noun: "bitterness" },
  malt: { more: "maltier", noun: "malt" },
  hopAroma: { more: "hoppier", noun: "hop aroma" },
  sour: { more: "more sour", noun: "sourness" },
  roast: { more: "roastier", noun: "roast" },
};
const word = (k: string) => axisWords[k] ?? { more: `more ${k}`, noun: k };

/** Ids from a comma list: known ids only, no repeats, at most MAX_COMPARE. */
export function parseIds(
  raw: string | null,
  valid: ReadonlySet<string>,
): string[] {
  const out: string[] = [];
  for (const id of (raw ?? "").split(",").map((s) => s.trim())) {
    if (id && valid.has(id) && !out.includes(id)) out.push(id);
    if (out.length === MAX_COMPARE) break;
  }
  return out;
}

/** Gap at or above which an axis counts as a real difference (scores are 0-5 estimates). */
export const BIG_GAP = 2;

/**
 * Plain-English differences, biggest first.
 * Two drinks: "Laphroaig 10 is smokier (+5)". Three: "Most smoke: X (5); least: Y (0)".
 */
export function differences<T extends Item>(
  picked: T[],
  axes: readonly string[],
): string[] {
  if (picked.length < 2) return [];
  const rows = axes
    .map((k) => {
      const vals = picked.map((p) => p.profile[k] ?? 0);
      const hi = Math.max(...vals);
      const lo = Math.min(...vals);
      return {
        k,
        hi,
        lo,
        gap: hi - lo,
        top: picked[vals.indexOf(hi)]!,
        bottom: picked[vals.indexOf(lo)]!,
      };
    })
    .filter((r) => r.gap >= BIG_GAP)
    .sort((a, z) => z.gap - a.gap || axes.indexOf(a.k) - axes.indexOf(z.k));
  if (picked.length === 2) {
    return rows.map((r) => `${r.top.name} is ${word(r.k).more} (+${r.gap})`);
  }
  return rows.map(
    (r) =>
      `Most ${word(r.k).noun}: ${r.top.name} (${r.hi}); least: ${r.bottom.name} (${r.lo})`,
  );
}

/** Axes where every pick scores at least 3: the common ground ("all three are sweet"). */
export function shared<T extends Item>(
  picked: T[],
  axes: readonly string[],
): string[] {
  if (picked.length < 2) return [];
  return axes
    .filter((k) => picked.every((p) => (p.profile[k] ?? 0) >= 3))
    .map((k) => word(k).noun);
}

/** True when every pick has exactly the same profile (e.g. two beers of one style). */
export function identicalProfiles<T extends Item>(
  picked: T[],
  axes: readonly string[],
): boolean {
  return (
    picked.length >= 2 &&
    picked.every((p) =>
      axes.every((k) => (p.profile[k] ?? 0) === (picked[0]!.profile[k] ?? 0)),
    )
  );
}

export interface NextPick<T> {
  /** Why: "more like all of these", or "if you liked X best" */
  reason: string;
  item: T;
  /** Liked-best drink this follows, null for the blend */
  from: T | null;
}

/**
 * What to buy next. One pick nearest the blend of all picks, then one per pick for
 * "if this was your favourite": nearest to it, pushed away from the others.
 * Skips the picks and anything in `exclude` (already tasted); never repeats a drink.
 */
export function nextPicks<T extends Item>(
  picked: T[],
  all: T[],
  axes: readonly string[],
  exclude: ReadonlySet<string>,
): NextPick<T>[] {
  if (picked.length === 0) return [];
  const used = new Set<string>([...exclude, ...picked.map((p) => p.id)]);
  const take = (target: Profile | null): T | undefined => {
    if (!target) return undefined;
    const got = nearest(target, all, axes, used, 1)[0];
    if (got) used.add(got.id);
    return got;
  };
  const out: NextPick<T>[] = [];
  if (picked.length >= 2) {
    const blend = take(
      targetFromVerdicts(
        picked.map((p) => p.profile),
        [],
        axes,
      ),
    );
    if (blend)
      out.push({ reason: "More like all of these", item: blend, from: null });
  }
  for (const fav of picked) {
    const others = picked.filter((p) => p !== fav).map((p) => p.profile);
    const item = take(targetFromVerdicts([fav.profile], others, axes));
    if (item)
      out.push({
        reason:
          picked.length === 1
            ? `Closest to ${fav.name}`
            : `If you liked ${fav.name} best`,
        item,
        from: fav,
      });
  }
  return out;
}
