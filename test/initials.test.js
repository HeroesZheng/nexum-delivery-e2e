import test from "node:test";
import assert from "node:assert/strict";
import { initials } from "../src/initials.js";

test("按顺序取名和姓的首字母", () => assert.equal(initials("Ada Lovelace"), "AL"));
test("单段姓名的首字母转为大写", () => assert.equal(initials("ada"), "A"));
test("空字符串返回空字符串", () => assert.equal(initials(""), ""));
test("保留中间名的首字母", () => assert.equal(initials("ada byron lovelace"), "ABL"));
test("忽略首尾和重复的空白", () => assert.equal(initials("  Ada  \tLovelace  "), "AL"));
test("纯空白输入返回空字符串", () => assert.equal(initials(" \t "), ""));
