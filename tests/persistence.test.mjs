import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Persistence, SAVE_KEY } from '../site/scripts/persistence.js';
import { newState, restoreState,actions } from '../site/scripts/engine.js';
const model = JSON.parse(readFileSync('site/content/adventure.json'));
const memory = () => {
  const data = new Map();
  return { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
};
test('stale saves and stale restarts leave newer data intact', () => {
  const disk = memory(), a = new Persistence(disk), b = new Persistence(disk);
  for (const p of [a,b]) p.read(x => x);
  assert.ok(a.save(newState()));
  assert.equal(b.save({}), false);
  assert.equal(b.status, 'conflict');
  assert.equal(b.restart({}), false);
  assert.deepEqual(JSON.parse(disk.getItem(SAVE_KEY)), newState());
});
test('corrupt bytes remain intact until deliberate replacement', () => {
  const disk = memory(), p = new Persistence(disk);
  disk.setItem(SAVE_KEY, '{');
  p.read(x => x);
  assert.equal(p.save(newState()), false);
  assert.equal(disk.getItem(SAVE_KEY), '{');
  assert.ok(p.restart(newState()));
  assert.deepEqual(p.read(x => restoreState(model, x)), newState());
});
test('restores a draft but rejects impossible progress, hints and malformed answers', () => {
  const s = actions.openChapter(actions.start(newState()), model.chapters[0].id);
  s.drafts.P1 = {key:'partial'};
  assert.deepEqual(restoreState(model,s),s);
  for (const fragment of [{finished:true},{done:{P2:'solved'},index:2},{hints:{P1:4}},{drafts:{P1:{}}}])
    assert.throws(() => restoreState(model,{...s,...fragment}), /CORRUPT/);
});
