import test from 'node:test';
import assert from 'node:assert/strict';
import { SPRITE, frameForPointer, restingFrame } from '../../src/animations/characterFrames.js';

test('the pointer maps to idle at the center and to both profiles at the edges', () => {
  assert.equal(frameForPointer(1020, 1020, 1440), SPRITE.idle);
  assert.equal(frameForPointer(0, 1020, 1440), 0);
  assert.equal(frameForPointer(1440, 1020, 1440), SPRITE.count - 1);
});

test('the character never rests with its eyes closed and always turns in order', () => {
  let previous = -1;
  for (let x = 0; x <= 1440; x += 2) {
    const frame = frameForPointer(x, 1020, 1440);
    assert.ok(!(frame >= 19 && frame <= 31) && !(frame >= 53 && frame <= 65));
    assert.ok(frame >= previous);
    previous = frame;
  }
  assert.equal(restingFrame(-5), 0);
  assert.equal(restingFrame(999), SPRITE.count - 1);
});
