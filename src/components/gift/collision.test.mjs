import test from 'node:test';
import assert from 'node:assert/strict';
import { moveWithCollision, isWalkable, normalizeMovement, simulationDelta } from './collision.ts';
import { firstRoom, roomColliders } from './rooms.ts';

const move = (p, d) => moveWithCollision(p, d, firstRoom.floors, roomColliders);
test('doorway permits crossing the adjacent room/landing seam', () => {
  const p = move({x:0,z:-5}, {x:0,z:-2});
  assert.ok(p.z < -6.9);
});
test('walls block a large movement without tunneling', () => {
  const p = move({x:0,z:0}, {x:20,z:0});
  assert.ok(p.x <= 5.72 && p.x > 5.5);
});
test('wall contact permits sliding and stays inside corner', () => {
  const p = move({x:5.7,z:4}, {x:2,z:3});
  assert.ok(p.x <= 5.72 && p.z <= 5.72 && p.z > 5.5);
});
test('floor union blocks leaving landing and exterior corners', () => {
  const p = move({x:0,z:-7}, {x:5,z:-5});
  assert.ok(p.x <= 1.12 && p.z >= -8.72);
  assert.equal(isWalkable({x:4,z:-7}, firstRoom.floors, roomColliders), false);
});
test('pedestal is solid and player cannot occupy its center', () => {
  const p = move({x:0,z:0}, {x:0,z:-3});
  assert.ok(p.z >= -1.6);
});
test('diagonal input is normalized without amplifying joystick input', () => {
  assert.ok(Math.abs(Math.hypot(...Object.values(normalizeMovement(1,1))) - 1) < 1e-9);
  assert.deepEqual(normalizeMovement(.2,.3), {x:.2,z:.3});
});
test('large, negative and invalid simulation deltas are bounded', () => {
  assert.equal(simulationDelta(10), .05);
  assert.equal(simulationDelta(-1), 0);
  assert.equal(simulationDelta(NaN), 0);
  assert.deepEqual(move({x:0,z:0}, {x:Infinity,z:0}), {x:0,z:0});
});
