import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { numbered } from "../src/numbered.js";

test("单项从 1 开始编号", () => assert.equal(numbered(["a"]), "1. a"));
test("只在两项之间换行", () => assert.equal(numbered(["a", "b"]), "1. a\n2. b"));
test("编号进入两位数时仍按顺序列出每一项", () => {
  const items = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
  assert.equal(numbered(items), "1. a\n2. b\n3. c\n4. d\n5. e\n6. f\n7. g\n8. h\n9. i\n10. j");
});
test("空数组返回空字符串", () => assert.equal(numbered([]), ""));
test("空清单返回空字符串", () => {
  assert.equal(numbered(["a"]), "1. a");
  assert.equal(numbered([]), "");
});
test("单项清单清空后返回空字符串", () => {
  const items = ["a"];
  assert.equal(numbered(items), "1. a");
  items.length = 0;
  assert.equal(numbered(items), "");
});
test("重复项按原顺序分别编号", () => assert.equal(numbered(["乙", "甲", "乙"]), "1. 乙\n2. 甲\n3. 乙"));
test("保留空项和首尾空格", () => assert.equal(numbered(["", " a "]), "1. \n2.  a "));
test("六项清单完整保留第六项", () => {
  const items = ["a", "b", "c", "d", "e", "f"];
  assert.equal(numbered(items), "1. a\n2. b\n3. c\n4. d\n5. e\n6. f");
});

test("README 的两项编号清单示例与实际输出一致", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8").replace(/\r\n/g, "\n");
  assert.ok(readme.includes('import { numbered } from "./src/numbered.js";'), "示例应导入 numbered");
  assert.ok(readme.includes('console.log(numbered(["a", "b"]));'), "示例应传入两项内容");
  const output = ["```text", numbered(["a", "b"]), "```"].join("\n");
  assert.ok(readme.includes(output), "示例应展示完整的两行编号结果");
});

test("变更日志在 Unreleased 下记录新增 numbered 编号清单功能", () => {
  const changelog = readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8");
  const unreleased = changelog.split(/(?=^##[ \t]+)/m).find(section => /^## Unreleased\r?\n/.test(section));
  assert.ok(unreleased, "变更日志应包含 Unreleased 章节");
  assert.match(unreleased, /^- 新增 `numbered\(items\)`.*编号/m, "Unreleased 应记录新增 numbered 编号清单功能");
});
