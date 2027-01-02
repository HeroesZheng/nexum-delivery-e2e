import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { createServer } from "../src/server.mjs";
import { greet } from "../src/greet.js";

const token = randomUUID();
const headers = { "x-token": token };

async function startServer(t, ...args) {
  const server = createServer(token);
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
