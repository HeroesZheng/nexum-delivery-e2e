import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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

test("问候六人时保留第六个名字", () => {
  assert.equal(
    greet("Ada", "Bob", "Cara", "Dan", "Eve", "Finn"),
    "Hello, Ada, Bob, Cara, Dan, Eve and Finn!"
  );
});

test("问候七人时按顺序列出全部名字", () => {
  assert.equal(
    greet("Ada", "Bob", "Cara", "Dan", "Eve", "Finn", "Grace"),
    "Hello, Ada, Bob, Cara, Dan, Eve, Finn and Grace!"
  );
});

test("README 的三人问候示例与实际输出一致", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  const output = greet("Ada", "Bob", "Cara");
  const example = `console.log(greet("Ada", "Bob", "Cara")); // ${output}`;
  assert.ok(readme.split(/\r?\n/).includes(example), `README 应包含 ${example}`);
});

test("变更日志记录 greet 支持多人问候", () => {
  const changelog = readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8");
  assert.match(changelog, /^- .*\bgreet\b.*(多人|多个名字)/m);
});
