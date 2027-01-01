import test from 'node:test';
import assert from 'node:assert/strict';
import { AdBoundary } from '../sample/ad-boundary.mjs';

const event = (id = 'one', phase = 'game-over') => ({ id, phase });
test('active gameplay never presents ads', async () => {
  let calls = 0;
  const gate = new AdBoundary({ entitlement: async () => false, presenter: async () => { calls++; return true; } });
  assert.equal(await gate.onBreak(event('one', 'playing')), 'ignored');
  assert.equal(calls, 0);
});
test('verified ad-free entitlement suppresses ads', async () => {
  const gate = new AdBoundary({ entitlement: async () => true, presenter: async () => { throw Error('must not call'); } });
  assert.equal(await gate.onBreak(event()), 'ad-free');
});
test('one presentation per consecutive break', async () => {
  let calls = 0;
  const gate = new AdBoundary({ entitlement: async () => false, presenter: async () => { calls++; return true; } });
  assert.equal(await gate.onBreak(event()), 'shown');
  assert.equal(await gate.onBreak(event()), 'duplicate');
  assert.equal(await gate.onBreak(event('two')), 'shown');
  assert.equal(calls, 2);
});
test('SDK failure does not block future breaks', async () => {
  let calls = 0;
  const gate = new AdBoundary({ entitlement: async () => false, presenter: async () => { if (++calls === 1) throw Error('offline'); return true; } });
  assert.equal(await gate.onBreak(event()), 'unavailable');
  assert.equal(await gate.onBreak(event('two')), 'shown');
});
test('no fill is unavailable', async () => {
  const gate = new AdBoundary({ entitlement: async () => false, presenter: async () => false });
  assert.equal(await gate.onBreak(event()), 'unavailable');
});
test('concurrent breaks do not overlap', async () => {
  let release;
  const hold = new Promise(resolve => { release = resolve; });
  const gate = new AdBoundary({ entitlement: async () => false, presenter: async () => hold });
  const pending = gate.onBreak(event());
  assert.equal(await gate.onBreak(event('two')), 'duplicate');
  release(true);
  assert.equal(await pending, 'shown');
});
