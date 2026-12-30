import assert from "node:assert/strict";
import test from "node:test";

import { clamp, sum } from "../src/math.js";

test("sum adds all values", () => {
  assert.equal(sum([1, 2, 3]), 6);
  assert.equal(sum([]), 0);
});

test("clamp keeps values inside the requested range", () => {
  assert.equal(clamp(-2, 0, 10), 0);
  assert.equal(clamp(4, 0, 10), 4);
  assert.equal(clamp(20, 0, 10), 10);
});
