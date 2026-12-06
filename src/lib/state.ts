import { levels } from '../data/knowledge';
import { QUIZ_BONUS, quizKey } from './quiz';

const KEY = 'dd:v1';

export type TasteKind = 'whisky' | 'beer';
export type Verdict = 'up' | 'down';

export interface DDState {
  xp: number;
  stamps: { distilleries: string[]; breweries: string[] };
  /** Drinks tasted (separate from venue visits), by tasting-passport id */
  tasted: { whisky: string[]; beer: string[] };
  /** Verdict on a tasted drink, keyed `${kind}:${id}` */
  verdict: Record<string, Verdict>;
  read: string[];
  /** Experiences marked as done, by experience id */
  done: string[];
  best: Record<string, number>;
  awarded: string[];
  /** XP earned today per game, keyed `${game}:${YYYY-MM-DD}`; old days are pruned */
  daily: Record<string, number>;
}

const fresh = (): DDState => ({
  xp: 0,
  stamps: { distilleries: [], breweries: [] },
  tasted: { whisky: [], beer: [] },
  verdict: {},
  read: [],
  done: [],
  best: {},
  awarded: [],
  daily: {},
});

const strs = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

function sanitise(raw: unknown): DDState {
  const s = fresh();
  if (!raw || typeof raw !== 'object') return s;
  const r = raw as Record<string, any>;
  if (typeof r.xp === 'number' && Number.isFinite(r.xp) && r.xp >= 0) s.xp = Math.floor(r.xp);
  s.stamps.distilleries = strs(r.stamps?.distilleries);
  s.stamps.breweries = strs(r.stamps?.breweries);
  s.tasted.whisky = strs(r.tasted?.whisky);
  s.tasted.beer = strs(r.tasted?.beer);
  if (r.verdict && typeof r.verdict === 'object') {
    for (const [k, v] of Object.entries(r.verdict)) if (v === 'up' || v === 'down') s.verdict[k] = v;
  }
  s.read = strs(r.read);
  s.done = strs(r.done);
  s.awarded = strs(r.awarded);
  if (r.daily && typeof r.daily === 'object') {
    for (const [k, v] of Object.entries(r.daily)) if (typeof v === 'number' && Number.isFinite(v) && v >= 0) s.daily[k] = v;
  }
  if (r.best && typeof r.best === 'object') {
    for (const [k, v] of Object.entries(r.best)) if (typeof v === 'number' && Number.isFinite(v)) s.best[k] = v;
  }
  return s;
}

let cache: DDState | null = null;

/** Drop the in-memory copy and re-read localStorage (another tab may have changed it). */
function reload(): DDState {
  cache = null;
  return getState();
}

export function getState(): DDState {
  if (cache) return cache;
  let parsed: unknown = null;
  try {
    const txt = localStorage.getItem(KEY);
    if (txt) parsed = JSON.parse(txt);
  } catch {
    parsed = null;
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* storage unavailable */
    }
  }
  cache = sanitise(parsed);
  return cache;
}

function save(): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(getState()));
  } catch {
    /* storage unavailable: state lives for this page only */
  }
}

export interface LevelInfo {
  index: number;
  name: string;
  blurb: string;
  min: number;
  next: number | null;
  progress: number; // 0-1 towards next level
}

export function level(xp: number): LevelInfo {
  let index = 0;
  levels.forEach((l, i) => {
    if (xp >= l.min) index = i;
  });
  const cur = levels[index]!;
  const nxt = levels[index + 1];
  return {
    index,
    name: cur.name,
    blurb: cur.blurb,
    min: cur.min,
    next: nxt ? nxt.min : null,
    progress: nxt ? (xp - cur.min) / (nxt.min - cur.min) : 1,
  };
}

export function toast(msg: string): void {
  let host = document.getElementById('toasts');
  if (!host) {
    host = document.createElement('div');
    host.id = 'toasts';
    host.setAttribute('role', 'status');
    host.setAttribute('aria-live', 'polite');
    document.body.appendChild(host);
  }
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  host.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

/** Add XP. With onceKey the award happens only the first time. Returns XP actually added. */
/** True if a once-key award was already given: a cheap check before addXP in repaint code. */
export function wasAwarded(onceKey: string): boolean {
  return getState().awarded.includes(onceKey);
}

export function addXP(amount: number, onceKey?: string): number {
  const s = reload();
  if (onceKey) {
    if (s.awarded.includes(onceKey)) return 0;
    s.awarded.push(onceKey);
  }
  if (amount > 0) {
    s.xp += amount;
    toast(`+${amount} XP`);
  }
  save();
  window.dispatchEvent(new CustomEvent('dd:xp', { detail: { xp: s.xp, added: amount } }));
  return amount;
}

export function isStamped(kind: 'distilleries' | 'breweries', id: string): boolean {
  return getState().stamps[kind].includes(id);
}

/** Stamp a venue; +15 XP the first time. Returns true if newly stamped. */
export function stamp(kind: 'distilleries' | 'breweries', id: string): boolean {
  const s = reload();
  if (s.stamps[kind].includes(id)) return false;
  s.stamps[kind].push(id);
  save();
  addXP(15, `stamp:${kind}:${id}`);
  return true;
}

export function isTasted(kind: TasteKind, id: string): boolean {
  return getState().tasted[kind].includes(id);
}

/** Mark a drink tasted (+10 XP the first time ever) or untasted. Fires `dd:taste`. */
export function setTasted(kind: TasteKind, id: string, on: boolean): void {
  const s = reload();
  const list = s.tasted[kind];
  const has = list.includes(id);
  if (on === has) return;
  if (on) list.push(id);
  else {
    list.splice(list.indexOf(id), 1);
    delete s.verdict[`${kind}:${id}`];
  }
  save();
  if (on) addXP(10, `taste:${kind}:${id}`);
  window.dispatchEvent(new CustomEvent('dd:taste', { detail: { kind, id, on } }));
}

export function getVerdict(kind: TasteKind, id: string): Verdict | null {
  return getState().verdict[`${kind}:${id}`] ?? null;
}

/** Set or clear (null) a verdict; only for tasted drinks. */
export function setVerdict(kind: TasteKind, id: string, v: Verdict | null): void {
  const s = reload();
  if (!s.tasted[kind].includes(id)) return;
  const key = `${kind}:${id}`;
  if (v) s.verdict[key] = v;
  else delete s.verdict[key];
  save();
  window.dispatchEvent(new CustomEvent('dd:taste', { detail: { kind, id, on: true } }));
}

export function markRead(cardId: string): boolean {
  const s = reload();
  if (s.read.includes(cardId)) return false;
  s.read.push(cardId);
  save();
  addXP(5, `read:${cardId}`);
  return true;
}

export function isDone(id: string): boolean {
  return getState().done.includes(id);
}

/** Mark an experience done (+10 XP the first time ever) or not done. Fires `dd:done`. */
export function setDone(id: string, on: boolean): void {
  const s = reload();
  const has = s.done.includes(id);
  if (on === has) return;
  if (on) s.done.push(id);
  else s.done.splice(s.done.indexOf(id), 1);
  save();
  if (on) addXP(10, `done:${id}`);
  window.dispatchEvent(new CustomEvent('dd:done', { detail: { id, on } }));
}

export const GAME_DAILY_CAP = 30;
const todayKey = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Game XP, capped per game per day. Returns XP actually added. */
export function addGameXP(game: string, amount: number): number {
  const s = reload();
  const day = todayKey();
  for (const k of Object.keys(s.daily)) if (!k.endsWith(`:${day}`)) delete s.daily[k];
  const key = `${game}:${day}`;
  const room = Math.max(0, GAME_DAILY_CAP - (s.daily[key] ?? 0));
  const give = Math.min(amount, room);
  if (give <= 0) {
    save();
    if (amount > 0) toast(`Daily XP cap reached for this game (${GAME_DAILY_CAP})`);
    return 0;
  }
  s.daily[key] = (s.daily[key] ?? 0) + give;
  save();
  return addXP(give);
}

/** Award XP for the first `max` calls per calendar day using once-keys `${prefix}:${day}:${n}`. */
export function addXPDailyLimited(prefix: string, amount: number, max: number): number {
  const s = reload();
  const day = todayKey();
  for (let n = 1; n <= max; n++) {
    const key = `${prefix}:${day}:${n}`;
    if (!s.awarded.includes(key)) return addXP(amount, key);
  }
  return 0;
}

/** Record a score; keeps the best. Returns true if it is a new best. */
export function recordBest(game: string, score: number): boolean {
  const s = reload();
  if (score > (s.best[game] ?? 0)) {
    s.best[game] = score;
    save();
    return true;
  }
  return false;
}

export const base = (path = ''): string => {
  const b = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${b}/${path.replace(/^\//, '')}`;
};

export const isHttpUrl = (u: string | null | undefined): u is string => !!u && /^https?:\/\//i.test(u);

/** Wire the nav XP pill and any [data-xp-*] elements to live state. */
export function bindXP(): void {
  const render = () => {
    const xp = getState().xp;
    const l = level(xp);
    document.querySelectorAll<HTMLElement>('[data-xp-value]').forEach((e) => (e.textContent = String(xp)));
    document.querySelectorAll<HTMLElement>('[data-xp-level]').forEach((e) => (e.textContent = l.name));
    document.querySelectorAll<HTMLElement>('[data-xp-next]').forEach(
      (e) => (e.textContent = l.next === null ? 'Top level reached' : `${l.next - xp} XP to next level`),
    );
    document.querySelectorAll<HTMLElement>('[data-xp-bar]').forEach((e) => {
      e.style.width = `${Math.round(l.progress * 100)}%`;
      e.parentElement?.setAttribute('aria-valuenow', String(Math.round(l.progress * 100)));
    });
  };
  render();
  window.addEventListener('dd:xp', render);
  window.addEventListener('storage', (e) => {
    if (e.key === KEY || e.key === null) {
      cache = null;
      window.dispatchEvent(new CustomEvent('dd:xp', { detail: { xp: getState().xp, added: 0 } }));
    }
  });
}

/** True if the card's quiz bonus was already paid. */
export const quizPassed = (cardId: string): boolean => wasAwarded(quizKey(cardId));

/** A correct quiz answer marks the card read (+5 XP once). The bonus is paid only for a first-try answer, once per card (not farmable). Returns the bonus XP given. */
export function passQuiz(cardId: string, firstTry = true): number {
  markRead(cardId);
  return firstTry ? addXP(QUIZ_BONUS, quizKey(cardId)) : 0;
}
