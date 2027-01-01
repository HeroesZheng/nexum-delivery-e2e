import test from "node:test";
import assert from "node:assert/strict";
import { greet } from "../src/greet.js";

test("greets by name", () => assert.equal(greet("Ada"), "Hello, Ada!"));

test("用 and 连接两个人的名字", () => {
  assert.equal(greet("Ada", "Bob"), "Hello, Ada and Bob!");
});

test("问候三人时在 and 前省略逗号", () => {
  assert.equal(greet("Ada", "Bob", "Cara"), "Hello, Ada, Bob and Cara!");
});

test("按传入顺序列出所有名字", () => {
  assert.equal(greet("Zoe", "Ada", "Bob", "Cara"), "Hello, Zoe, Ada, Bob and Cara!");
});

test("保留重名的问候对象", () => {
  assert.equal(greet("Ada", "Bob", "Ada"), "Hello, Ada, Bob and Ada!");
});

test("无参数调用保留原有结果", () => {
  assert.equal(greet(), "Hello, undefined!");
});
