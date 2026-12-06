import { test } from 'node:test';
import assert from 'node:assert/strict';
import { experiences, experienceAreas, experienceTypes } from '../src/data/experiences.ts';

test('there are at least 40 experiences', () => {
  assert.ok(experiences.length >= 40, `only ${experiences.length}`);
});

test('experience ids are unique', () => {
  const ids = experiences.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every url is https and every entry has valid fields', () => {
  for (const e of experiences) {
    assert.match(e.url, /^https:\/\//, e.id);
    assert.ok(['whisky', 'beer', 'both'].includes(e.drink), `${e.id} drink`);
    assert.ok((experienceAreas as readonly string[]).includes(e.area), `${e.id} area`);
    assert.ok((experienceTypes as readonly string[]).includes(e.type), `${e.id} type`);
    assert.ok(e.name && e.where && e.summary, `${e.id} text`);
  }
});

test('London has brewery tours and brew-your-own days', () => {
  const london = experiences.filter((e) => e.area === 'London');
  assert.ok(london.filter((e) => e.type === 'Brewery tour').length >= 8);
  assert.ok(london.filter((e) => e.type === 'Brew day').length >= 4);
});
