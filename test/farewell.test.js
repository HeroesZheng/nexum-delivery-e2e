import test from "node:test";
import assert from "node:assert/strict";
import { farewell } from "../src/farewell.js";
import { greet } from "../src/greet.js";

test("按名字告别", () => assert.equal(farewell("Ada"), "Goodbye, Ada!"));
test("保留中文名字", () => assert.equal(farewell("小林"), "Goodbye, 小林!"));
test("保留空字符串", () => assert.equal(farewell(""), "Goodbye, !"));
test("保留名字首尾空格", () => assert.equal(farewell(" Ada "), "Goodbye,  Ada !"));
test("省略名字时直接告别", () => assert.equal(farewell(), "Goodbye!"));
test("显式传入 undefined 时直接告别", () => assert.equal(farewell(undefined), "Goodbye!"));

test("连续告别时只使用本次传入的名字", () => {
  assert.equal(farewell("Ada"), "Goodbye, Ada!");
  assert.equal(farewell(), "Goodbye!");
  assert.equal(farewell("Bo"), "Goodbye, Bo!");
});

test("交替调用问候语和告别语时各自保留原有格式", () => {
  assert.equal(typeof farewell, "function");
  assert.equal(greet("Ada"), "Hello, Ada!");
  assert.equal(farewell(), "Goodbye!");
  assert.equal(greet(), "Hello, undefined!");
  assert.equal(farewell("Ada"), "Goodbye, Ada!");
  assert.equal(greet(undefined), "Hello, undefined!");
  assert.equal(greet(""), "Hello, !");
});
