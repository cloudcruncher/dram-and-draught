export type Rand = () => number;

const pickFrom = <T>(a: readonly T[], rand: Rand): T => a[Math.floor(rand() * a.length)]!;
export function shuffled<T>(a: readonly T[], rand: Rand): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [r[i], r[j]] = [r[j]!, r[i]!];
  }
  return r;
}

// ---- Still Running?
export interface StillD { id: string; name: string; region: string; status: 'active' | 'lost' | 'closed'; founded: number; closed: number | null }
export interface StillQ { d: StillD; running: boolean }

/** A 50/50 mix of running and gone (lost or closed) distilleries. Null if either side is empty. */
export function stillQuestion(pool: readonly StillD[], rand: Rand): StillQ | null {
  const running = pool.filter((d) => d.status === 'active');
  const gone = pool.filter((d) => d.status !== 'active');
  if (!running.length || !gone.length) return null;
  const isRunning = rand() < 0.5;
  return { d: pickFrom(isRunning ? running : gone, rand), running: isRunning };
}

// ---- Cask Detective
export interface CaskType { id: string; name: string; descriptors: string[]; note: string }
export interface CaskQ { answer: CaskType; clues: string[]; options: CaskType[] }

/** Cask groups that taste alike: never offered as options in the same question. */
export const CONFUSABLE_CASKS: readonly (readonly string[])[] = [['port', 'red-wine'], ['oloroso', 'px'], ['bourbon', 'virgin']];
const confusable = (a: string, b: string): boolean => CONFUSABLE_CASKS.some((g) => g.includes(a) && g.includes(b));

/** Three of the answer's descriptors and four shuffled options including the answer.
 *  Distractors never share a chosen clue with the answer, and no two options are a confusable pair. */
export function caskQuestion(casks: readonly CaskType[], rand: Rand): CaskQ {
  const answer = pickFrom(casks, rand);
  const clues = shuffled(answer.descriptors, rand).slice(0, 3);
  const pool = casks.filter((c) => c.id !== answer.id && !confusable(c.id, answer.id) && !c.descriptors.some((d) => clues.includes(d)));
  const others: CaskType[] = [];
  for (const c of shuffled(pool, rand)) if (others.length < 3 && !others.some((o) => confusable(o.id, c.id))) others.push(c);
  return { answer, clues, options: shuffled([answer, ...others], rand) };
}

// ---- Stronger or Weaker (beer ABV)
export interface AbvStyle { name: string; abv: [number, number] }
export const abvMid = (s: AbvStyle): number => (s.abv[0] + s.abv[1]) / 2;

/** Two styles with non-overlapping ABV ranges and midpoints at least minGap apart; `stronger` is the index (0/1) of the higher one. */
export function abvDuel<T extends AbvStyle>(styles: readonly T[], rand: Rand, minGap = 0.5): { pair: [T, T]; stronger: 0 | 1 } | null {
  for (let i = 0; i < 60; i++) {
    const a = pickFrom(styles, rand);
    const b = pickFrom(styles, rand);
    const apart = a.abv[0] >= b.abv[1] || b.abv[0] >= a.abv[1];
    if (apart && Math.abs(abvMid(a) - abvMid(b)) >= minGap) return { pair: [a, b], stronger: abvMid(a) > abvMid(b) ? 0 : 1 };
  }
  return null;
}
