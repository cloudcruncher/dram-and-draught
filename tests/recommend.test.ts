import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nearest, targetFromVerdicts, closestLiked, distance } from '../src/lib/recommend.ts';

const axes = ['smoke', 'sweet'] as const;
const items = [
  { id: 'soft', name: 'Soft', tier: 1, profile: { smoke: 0, sweet: 5 } },
  { id: 'mid', name: 'Mid', tier: 2, profile: { smoke: 2, sweet: 3 } },
  { id: 'peat', name: 'Peat', tier: 3, profile: { smoke: 5, sweet: 1 } },
];

test('distance is euclidean over the given axes', () => {
  assert.equal(distance({ smoke: 0, sweet: 0 }, { smoke: 3, sweet: 4 }, axes), 5);
});

test('nearest skips excluded items and orders by distance', () => {
  const got = nearest({ smoke: 5, sweet: 1 }, items, axes, new Set(['peat']), 2).map((i) => i.id);
  assert.deepEqual(got, ['mid', 'soft']);
});

test('nearest breaks ties with the easier tier', () => {
  const twins = [{ ...items[2]!, id: 'b', tier: 3 }, { ...items[2]!, id: 'a', tier: 1 }];
  assert.equal(nearest({ smoke: 5, sweet: 1 }, twins, axes, new Set(), 1)[0]!.id, 'a');
});

test('targetFromVerdicts needs a like, moves away from dislikes, clamps 0-5', () => {
  assert.equal(targetFromVerdicts([], [{ smoke: 5 }], axes), null);
  const t = targetFromVerdicts([{ smoke: 4, sweet: 2 }], [{ smoke: 0, sweet: 5 }], axes)!;
  assert.equal(t.smoke, 5); // 4 + 0.5*4 = 6, clamped
  assert.equal(t.sweet, 0.5); // 2 + 0.5*(2-5)
});

test('closestLiked explains a pick', () => {
  assert.equal(closestLiked(items[1]!, [items[0]!, items[2]!], axes)!.id, 'soft');
  assert.equal(closestLiked(items[1]!, [], axes), null);
});
