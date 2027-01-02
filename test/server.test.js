import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { createServer } from "../src/server.mjs";
import { greet } from "../src/greet.js";

const token = randomUUID();
const headers = { "x-token": token };

function startServer(t, ...args) {
  return startWithTokens(t, token, ...args);
}

async function startWithTokens(t, tokens, ...args) {
  const server = createServer(tokens);
  assert.equal(server.listening, false);
  server.listen(...args);
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));

  const { address, port } = server.address();
  assert.equal(address, "127.0.0.1");
  assert.ok(port > 0);
  return `http://${address}:${port}`;
}

test("拒绝用无效口令创建服务", () => {
  assert.throws(() => createServer(), TypeError);
  assert.throws(() => createServer(""), TypeError);
});

test("指定通配地址时仍只监听本机", async (t) => {
  await startServer(t, 0, "0.0.0.0");
});

test("通过选项指定主机也只能监听本机", async (t) => {
  await startServer(t, { port: 0, host: "::" });
});

test("正确口令返回 200 和 Ada 的问候语", async (t) => {
  const base = await startServer(t, 0);
  const response = await fetch(base + "/greet?name=Ada", { headers });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "Hello, Ada!");
});

test("口令缺失返回 403", async (t) => {
  const base = await startServer(t, 0);
  const response = await fetch(base + "/greet?name=Ada");
  assert.equal(response.status, 403);
});

test("口令错误返回 403", async (t) => {
  const base = await startServer(t, 0);
  const response = await fetch(base + "/greet?name=Ada", {
    headers: { "x-token": token + "x" },
  });
  assert.equal(response.status, 403);
});

test("使用第一个解码后的名字，区分空串与未传名字", async (t) => {
  const base = await startServer(t, 0, "127.0.0.1");
  for (const [query, expected] of [
    ["?name=Lin", greet("Lin")],
    ["?name=Ada%20Lovelace&name=Bob", greet("Ada Lovelace")],
    ["?name=", greet("")],
    ["", greet()],
  ]) {
    const response = await fetch(base + "/greet" + query, { headers });
    assert.equal(response.status, 200);
    assert.equal(await response.text(), expected);
  }
});

test("用错误口令访问 /other 返回 403", async (t) => {
  const base = await startServer(t, 0);
  const response = await fetch(base + "/other", {
    headers: { "x-token": token + "x" },
  });
  assert.equal(response.status, 403);
});

test("先校验口令，再判断路径与方法", async (t) => {
  const base = await startServer(t, 0);
  assert.equal((await fetch(base + "/other")).status, 403);
  assert.equal((await fetch(base + "/other", { headers })).status, 404);
  const response = await fetch(base + "/greet", { method: "POST", headers });
  assert.equal(response.status, 404);
});

test("新旧口令均可访问问候服务，其他请求仍先鉴权再匹配路由", async (t) => {
  const base = await startWithTokens(t, ["new", "old"], 0);
  for (const value of ["new", "old"]) {
    const response = await fetch(base + "/greet", { headers: { "x-token": value } });
    assert.equal(response.status, 200);
    assert.equal(await response.text(), greet());
  }
  const wrong = await fetch(base + "/greet", { headers: { "x-token": "other" } });
  assert.equal(wrong.status, 403);
  assert.equal((await fetch(base + "/other")).status, 403);
  const old = { "x-token": "old" };
  assert.equal((await fetch(base + "/other", { headers: old })).status, 404);
  assert.equal((await fetch(base + "/greet", { method: "POST", headers: old })).status, 404);
});

test("空口令数组对所有路径和方法返回 403", async (t) => {
  const base = await startWithTokens(t, [], 0);
  for (const options of [{}, { headers }]) {
    assert.equal((await fetch(base + "/greet", options)).status, 403);
    assert.equal((await fetch(base + "/other", options)).status, 403);
    assert.equal((await fetch(base + "/greet", { ...options, method: "POST" })).status, 403);
  }
});

test("口令数组含空串或非字符串时拒绝创建服务", () => {
  assert.throws(() => createServer(["new", ""]), TypeError);
  assert.throws(() => createServer(["new", 123]), TypeError);
});

test("只配置新口令后，修改原数组不能让旧口令重新生效", async (t) => {
  const tokens = ["new"];
  const base = await startWithTokens(t, tokens, 0);
  tokens.push("old");
  for (const [value, expected] of [["new", 200], ["old", 403]]) {
    const response = await fetch(base + "/greet", { headers: { "x-token": value } });
    assert.equal(response.status, expected);
  }
});

test("从原数组移除旧口令只对新建的服务生效", async (t) => {
  const tokens = ["new", "old"];
  const original = await startWithTokens(t, tokens, 0);
  tokens.pop();
  const replacement = await startWithTokens(t, tokens, 0);

  const old = { headers: { "x-token": "old" } };
  const current = { headers: { "x-token": "new" } };
  assert.equal((await fetch(original + "/greet", old)).status, 200);
  assert.equal((await fetch(replacement + "/greet", old)).status, 403);
  assert.equal((await fetch(replacement + "/greet", current)).status, 200);
});

test("单口令仍只允许完全匹配的请求", async (t) => {
  const base = await startWithTokens(t, "one", 0);
  const url = base + "/greet?name=Ada";
  const response = await fetch(url, { headers: { "x-token": "one" } });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "Hello, Ada!");
  assert.equal((await fetch(url)).status, 403);
  assert.equal((await fetch(url, { headers: { "x-token": "ONE" } })).status, 403);
});
