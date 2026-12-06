// Content-based recommendations: every drink has a 0-5 profile vector; we suggest the
// untasted drinks nearest to a target profile (from a quiz, or from what you liked).

export type Profile = Record<string, number>;

export interface Item {
  id: string;
  name: string;
  profile: Profile;
  tier: number;
}

export function distance(
  a: Profile,
  b: Profile,
  axes: readonly string[],
): number {
  let d = 0;
  for (const k of axes) d += ((a[k] ?? 0) - (b[k] ?? 0)) ** 2;
  return Math.sqrt(d);
}

/** Nearest items to `target`, skipping `exclude`. Ties go to the lower (easier) tier, then name. */
export function nearest<T extends Item>(
  target: Profile,
  items: T[],
  axes: readonly string[],
  exclude: Set<string>,
  n = 3,
): T[] {
  return items
    .filter((i) => !exclude.has(i.id))
    .map((i) => ({ i, d: distance(target, i.profile, axes) }))
    .sort(
      (x, y) =>
        x.d - y.d || x.i.tier - y.i.tier || x.i.name.localeCompare(y.i.name),
    )
    .slice(0, n)
    .map((x) => x.i);
}

/**
 * Taste target from verdicts: the mean of liked profiles, pushed half a step away from the mean
 * of disliked ones, clamped to 0-5. Null when nothing is liked yet.
 */
export function targetFromVerdicts(
  liked: Profile[],
  disliked: Profile[],
  axes: readonly string[],
): Profile | null {
  if (liked.length === 0) return null;
  const mean = (ps: Profile[], k: string) =>
    ps.reduce((s, p) => s + (p[k] ?? 0), 0) / ps.length;
  const out: Profile = {};
  for (const k of axes) {
    let v = mean(liked, k);
    if (disliked.length) v += 0.5 * (v - mean(disliked, k));
    out[k] = Math.min(5, Math.max(0, v));
  }
  return out;
}

/** The liked item most similar to `rec`, to explain a pick ("because you liked ..."). */
export function closestLiked<T extends Item>(
  rec: T,
  liked: T[],
  axes: readonly string[],
): T | null {
  let best: T | null = null;
  let bd = Infinity;
  for (const l of liked) {
    const d = distance(rec.profile, l.profile, axes);
    if (d < bd) {
      bd = d;
      best = l;
    }
  }
  return best;
}
