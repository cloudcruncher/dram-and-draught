import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stillQuestion, caskQuestion, abvDuel, abvMid, CONFUSABLE_CASKS } from '../src/lib/games.ts';
import { topicProgress, nextCard } from '../src/lib/learn.ts';
import { isCorrect, isValidQuiz, quizKey, QUIZ_BONUS } from '../src/lib/quiz.ts';

const seq = (...n: number[]) => { let i = 0; return () => n[i++ % n.length]!; };
const d = (id: string, status: 'active' | 'lost' | 'closed') => ({ id, name: id, region: 'Islay', status, founded: 1800, closed: null });

test('stillQuestion mixes running and gone, and reports the right answer', () => {
  const pool = [d('a', 'active'), d('l', 'lost'), d('c', 'closed')];
  const run = stillQuestion(pool, seq(0.1, 0))!;
  assert.equal(run.running, true);
  assert.equal(run.d.id, 'a');
  const gone = stillQuestion(pool, seq(0.9, 0.9))!;
  assert.equal(gone.running, false);
  assert.equal(gone.d.id, 'c');
  assert.equal(stillQuestion([d('a', 'active')], Math.random), null);
});

const casks = ['a', 'b', 'c', 'd', 'e'].map((id) => ({ id, name: id, descriptors: [`${id}1`, `${id}2`, `${id}3`, `${id}4`], note: '' }));
test('caskQuestion gives 3 clues and 4 distinct options including the answer', () => {
  for (let i = 0; i < 20; i++) {
    const q = caskQuestion(casks, Math.random);
    assert.equal(q.clues.length, 3);
    assert.equal(new Set(q.options.map((o) => o.id)).size, 4);
    assert.ok(q.options.some((o) => o.id === q.answer.id));
    assert.ok(q.clues.every((c) => q.answer.descriptors.includes(c)));
  }
});

test('abvDuel picks differing midpoints and marks the stronger', () => {
  const s = [{ name: 'low', abv: [3, 4] as [number, number] }, { name: 'high', abv: [6, 8] as [number, number] }];
  for (let i = 0; i < 20; i++) {
    const r = abvDuel(s, Math.random)!;
    assert.ok(abvMid(r.pair[r.stronger]) > abvMid(r.pair[1 - r.stronger]));
  }
  assert.equal(abvDuel([s[0]!], Math.random), null);
});

const cards = [
  { id: 'a', level: 1 as const, tags: ['t1'] }, { id: 'b', level: 1 as const, tags: ['t2'] },
  { id: 'c', level: 1 as const, tags: ['t2'] }, { id: 'd', level: 2 as const, tags: ['t1'] },
];
test('topicProgress counts read per tag', () => {
  assert.deepEqual(topicProgress(cards, new Set(['b'])), [{ topic: 't1', read: 0, total: 2 }, { topic: 't2', read: 1, total: 2 }]);
});
test('nextCard prefers low level, then the topic furthest along, and respects locks', () => {
  assert.equal(nextCard(cards, new Set(['b']), 0)!.id, 'c');
  assert.equal(nextCard(cards, new Set(), 0)!.id, 'a');
  assert.equal(nextCard(cards, new Set(['a', 'b', 'c']), 0), null); // d is locked
  assert.equal(nextCard(cards, new Set(['a', 'b', 'c']), 1)!.id, 'd');
});

test('quiz grading and validation', () => {
  const q = { q: 'Q?', options: ['x', 'y'], answer: 1 };
  assert.ok(isCorrect(q, 1));
  assert.ok(!isCorrect(q, 0));
  assert.ok(isValidQuiz(q));
  assert.ok(!isValidQuiz({ ...q, answer: 2 }));
  assert.ok(!isValidQuiz({ ...q, options: ['x', 'x'] }));
  assert.equal(quizKey('w-age'), 'quiz:w-age');
  assert.equal(QUIZ_BONUS, 5);
});

import { whiskyCards, beerCards, caskTypes } from '../src/data/knowledge.ts';
test('card ids are unique and every quiz is valid', () => {
  const all = [...whiskyCards, ...beerCards];
  assert.equal(new Set(all.map((c) => c.id)).size, all.length);
  for (const c of all) if (c.quiz) assert.ok(isValidQuiz(c.quiz), c.id);
  assert.ok(all.filter((c) => c.quiz).length >= all.length - 2);
});
test('cask types have enough descriptors for a 3-clue question', () => {
  assert.ok(caskTypes.length >= 6);
  for (const c of caskTypes) assert.ok(c.descriptors.length >= 3, c.id);
});

test('cask descriptors are unique across casks', () => {
  const seen = new Map<string, string>();
  for (const c of caskTypes) for (const d of c.descriptors) {
    assert.ok(!seen.has(d), `${d} shared by ${seen.get(d)} and ${c.id}`);
    seen.set(d, c.id);
  }
});
test('caskQuestion never pairs confusable casks (seeded loop)', () => {
  let s = 12345;
  const rand = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = 0; i < 500; i++) {
    const q = caskQuestion(caskTypes, rand);
    const ids = q.options.map((o) => o.id);
    for (const g of CONFUSABLE_CASKS) assert.ok(!g.every((x) => ids.includes(x)), `${ids} contains ${g}`);
    for (const o of q.options) if (o.id !== q.answer.id) assert.ok(!o.descriptors.some((d) => q.clues.includes(d)));
    assert.equal(q.options.length, 4);
  }
});
test('abvDuel only pairs styles with non-overlapping ABV ranges', () => {
  const s = [{ name: 'a', abv: [4, 5] as [number, number] }, { name: 'b', abv: [4.5, 6] as [number, number] }, { name: 'c', abv: [7, 9] as [number, number] }];
  for (let i = 0; i < 100; i++) {
    const r = abvDuel(s, Math.random)!;
    const [x, y] = r.pair;
    assert.ok(x.abv[0] >= y.abv[1] || y.abv[0] >= x.abv[1]);
  }
});
