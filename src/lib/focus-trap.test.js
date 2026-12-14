import test from "node:test";
import assert from "node:assert/strict";

import {
  getFocusableElements,
  getTrapTarget,
} from "./focus-trap.js";

function fakeElement({ disabled = false, visible = true } = {}) {
  return {
    disabled,
    getClientRects: () => (visible ? [{}] : []),
    focus() {},
  };
}

test("getFocusableElements keeps only visible, enabled elements", () => {
  const visible = fakeElement();
  const disabled = fakeElement({ disabled: true });
  const hidden = fakeElement({ visible: false });
  const container = {
    querySelectorAll: () => [visible, disabled, hidden],
  };

  assert.deepEqual(getFocusableElements(container), [visible]);
  assert.deepEqual(getFocusableElements(null), []);
  assert.deepEqual(getFocusableElements({}), []);
});

test("getTrapTarget wraps at both ends and leaves middle focus alone", () => {
  const a = fakeElement();
  const b = fakeElement();
  const c = fakeElement();
  const elements = [a, b, c];

  assert.equal(getTrapTarget(elements, c, false), a);
  assert.equal(getTrapTarget(elements, a, true), c);
  assert.equal(getTrapTarget(elements, b, false), null);
  assert.equal(getTrapTarget(elements, b, true), null);
  assert.equal(getTrapTarget(elements, a, false), null);
  assert.equal(getTrapTarget(elements, c, true), null);
});

test("getTrapTarget pulls escaped focus back into the dialog", () => {
  const a = fakeElement();
  const b = fakeElement();
  const outside = fakeElement();

  assert.equal(getTrapTarget([a, b], outside, false), a);
  assert.equal(getTrapTarget([a, b], outside, true), b);
  assert.equal(getTrapTarget([], outside, false), null);
  assert.equal(getTrapTarget(null, outside, false), null);
});
