export interface PathCard { id: string; level: 1 | 2 | 3; tags: string[] }

export interface TopicProgress { topic: string; read: number; total: number }

/** Read/total per tag (a card counts towards each of its tags), sorted by topic name. */
export function topicProgress(cards: readonly PathCard[], read: ReadonlySet<string>): TopicProgress[] {
  const m = new Map<string, TopicProgress>();
  for (const c of cards) {
    for (const t of c.tags) {
      const p = m.get(t) ?? { topic: t, read: 0, total: 0 };
      p.total++;
      if (read.has(c.id)) p.read++;
      m.set(t, p);
    }
  }
  return [...m.values()].sort((a, b) => a.topic.localeCompare(b.topic));
}

/**
 * Suggested next card: the lowest-level unread card the player has unlocked
 * (levelIndex 0-2 unlocks card levels 1-3). Ties go to the topic already furthest
 * along, then to the original order. Returns null when nothing is left.
 */
export function nextCard<T extends PathCard>(cards: readonly T[], read: ReadonlySet<string>, levelIndex: number): T | null {
  const prog = new Map(topicProgress(cards, read).map((p) => [p.topic, p.read / p.total]));
  const ratio = (c: T) => Math.max(...c.tags.map((t) => prog.get(t) ?? 0));
  let best: T | null = null;
  for (const c of cards) {
    if (read.has(c.id) || c.level - 1 > levelIndex) continue;
    if (!best || c.level < best.level || (c.level === best.level && ratio(c) > ratio(best))) best = c;
  }
  return best;
}
