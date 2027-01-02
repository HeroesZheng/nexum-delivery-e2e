import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createTokenValidator } from "../src/auth/token.mjs";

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
