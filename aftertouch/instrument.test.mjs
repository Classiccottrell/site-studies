import test from 'node:test';
import assert from 'node:assert/strict';
import { compose, presetPoints, samplePath, stepFrom } from './instrument.js';

test('presets are distinct, repeatable, bounded drawings', () => {
  const keys = ['drift', 'stairs', 'loop'];
  const drawings = keys.map(presetPoints);
  for (const [index, drawing] of drawings.entries()) {
    assert.deepEqual(drawing, presetPoints(keys[index]));
    assert.ok(drawing.length > 60);
    assert.ok(drawing.every(({ x, y }) => x >= 0 && x <= 1 && y >= 0 && y <= 1));
  }
  assert.equal(new Set(drawings.map(JSON.stringify)).size, 3);
});

test('sampling follows distance even when pointer events cluster', () => {
  const line = [{x:0,y:0},{x:.01,y:0},{x:.012,y:0},{x:1,y:0}];
  assert.deepEqual(samplePath(line, 3), [{x:0,y:0},{x:.5,y:0},{x:1,y:0}]);
  assert.deepEqual(samplePath([], 4), []);
  assert.deepEqual(samplePath([{x:.3,y:.4},{x:.3,y:.4}], 4), [{x:.3,y:.4}]);
});

test('height maps to pitch, each event follows the previous, and duration stays short', () => {
  const rising = compose([{x:0,y:.95},{x:1,y:.05}]);
  assert.ok(rising.at(-1).midi > rising[0].midi);
  assert.equal(rising[0].at, 0);
  assert.equal(rising.at(-1).progress, 1);
  for (const i of rising.keys()) {
    assert.ok(rising[i].duration > 0);
    if (i > 0) assert.equal(rising[i].at, rising[i - 1].at + rising[i - 1].duration);
  }
  assert.ok(rising.at(-1).at + rising.at(-1).duration < 8);
  const up = compose([{x:.1,y:.99},{x:.1,y:.01}]);
  const across = compose([{x:.1,y:.5},{x:.9,y:.5}]);
  assert.notEqual(up[0].duration, across[0].duration);
  assert.equal(compose([{x:.5,y:.5}]).length, 1);
});

test('keyboard steps cannot drift outside the drawing', () => {
  assert.deepEqual(stepFrom({x:0,y:1}, 'ArrowLeft'), {x:0,y:1});
  assert.deepEqual(stepFrom({x:0,y:1}, 'ArrowDown'), {x:0,y:1});
  assert.ok(stepFrom({x:.4,y:.3}, 'ArrowRight').x > .4);
  assert.ok(stepFrom({x:.4,y:.3}, 'ArrowUp').y < .3);
});
