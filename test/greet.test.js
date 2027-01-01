import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "../src/greet.js";
test("greets by name", () => assert.equal(greet("Ada"), "Hello, Ada!"));

test("trims surrounding spaces from the name", () => {
  assert.equal(greet("  Ada "), "Hello, Ada!");
});

test("preserves spaces within the name", () => {
  assert.equal(greet("  Ada  Lovelace "), "Hello, Ada  Lovelace!");
});
