import test from "node:test";
import assert from "node:assert/strict";
import { numbered } from "../src/numbered.js";

test("单项从 1 开始编号", () => assert.equal(numbered(["a"]), "1. a"));
test("只在两项之间换行", () => assert.equal(numbered(["a", "b"]), "1. a\n2. b"));
test("编号进入两位数时仍按顺序列出每一项", () => {
  const items = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
  assert.equal(numbered(items), "1. a\n2. b\n3. c\n4. d\n5. e\n6. f\n7. g\n8. h\n9. i\n10. j");
});
test("空数组返回空字符串", () => assert.equal(numbered([]), ""));
test("重复项按原顺序分别编号", () => assert.equal(numbered(["乙", "甲", "乙"]), "1. 乙\n2. 甲\n3. 乙"));
test("保留空项和首尾空格", () => assert.equal(numbered(["", " a "]), "1. \n2.  a "));
test("六项清单完整保留第六项", () => {
  const items = ["a", "b", "c", "d", "e", "f"];
  assert.equal(numbered(items), "1. a\n2. b\n3. c\n4. d\n5. e\n6. f");
});
