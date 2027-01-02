import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createTokenValidator, isAllowed } from "../src/auth/token.mjs";

const token = "Test-" + randomUUID();
const isValidToken = createTokenValidator(token);

test("接受与配置完全相同的口令", () => {
  assert.equal(isValidToken(token), true);
});

test("拒绝缺失或为空的口令", () => {
  assert.equal(isValidToken(undefined), false);
  assert.equal(isValidToken(""), false);
});

test("口令区分大小写且必须完全匹配", () => {
  assert.equal(isValidToken(token.toLowerCase()), false);
  assert.equal(isValidToken(token.slice(1)), false);
});

test("配置口令必须是非空字符串", () => {
  for (const value of [undefined, "", 123]) {
    assert.throws(() => createTokenValidator(value), TypeError);
  }
});

test("轮换期间接受长度不同的新旧口令", () => {
  const tokens = ["new", "older"];
  assert.equal(isAllowed("new", tokens), true);
  assert.equal(isAllowed("older", tokens), true);
});

test("拒绝无效请求值和不完全匹配的口令", () => {
  for (const value of [undefined, "", 123, "NEW", "ne", "other", "longer"]) {
    assert.equal(isAllowed(value, ["new", "older"]), false);
  }
  assert.equal(isAllowed("\uD800", ["\uFFFD"]), false);
});

test("空口令数组拒绝所有口令", () => {
  assert.equal(isAllowed("new", []), false);
  assert.equal(isAllowed(undefined, []), false);
});
