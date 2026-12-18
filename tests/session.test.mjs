import test from 'node:test';
import assert from 'node:assert/strict';
import { initial, transition, perks } from '../src/session.ts';

const step = (session, type, id) => transition(session, { type, id });

test('Войти можно только при подтверждении на первом экране', () => {
  const denied = step(initial, 'decline');
  const appeal = step(denied, 'appeal');
  assert.equal(denied.screen, 'warning');
  assert.equal(appeal.screen, 'appeal');
  for (const locked of [initial, denied, appeal]) {
    assert.equal(step(locked, 'all'), locked);
    for (const { id } of perks) assert.equal(step(locked, 'toggle', id), locked);
    if (locked !== initial) assert.equal(step(locked, 'confirm'), locked);
    assert.equal(step(locked, 'reset'), initial);
  }
  assert.equal(step(initial, 'confirm').screen, 'panel');
});

test('Каждая из 32 комбинаций доступна, обратима и сбрасывается при выходе', () => {
  const open = step(initial, 'confirm');
  const all = perks.map(p => p.id);
  for (let mask = 0; mask < (1 << perks.length); mask++) {
    const ids = all.filter((_, i) => mask & (1 << i));
    const panel = ids.reduce((s, id) => step(s, 'toggle', id), open);
    assert.deepEqual(panel.enabled, ids);
    for (const id of all) {
      const toggled = step(panel, 'toggle', id);
      assert.equal(toggled.enabled.includes(id), !ids.includes(id));
      assert.deepEqual(new Set(step(toggled, 'toggle', id).enabled), new Set(ids));
    }
    assert.deepEqual(step(panel, 'all').enabled, ids.length === all.length ? [] : all);
    assert.equal(step(panel, 'reset'), initial);
    assert.deepEqual(step(step(panel, 'reset'), 'confirm').enabled, []);
  }
  assert.deepEqual(open.enabled, []);
});
