import { Server } from "node:http";
import { createTokenValidator } from "./auth/token.mjs";
import { greet } from "./greet.js";

class LocalServer extends Server {
  listen(portOrOptions, ...args) {
    // 只提取 TCP 端口，不透传可能改变绑定地址的主机、路径或文件描述符。
    const port = typeof portOrOptions === "number" ? portOrOptions : portOrOptions?.port;
    if (!Number.isInteger(port)) {
      throw new TypeError("请指定数字端口");
    }
    const callback = args.at(-1);
    return super.listen(port, "127.0.0.1", typeof callback === "function" ? callback : undefined);
  }
}

/**
 * 创建仅在 127.0.0.1 上提供问候的 HTTP 服务，由调用方启动和关闭。
 * @param {string | string[]} tokens 用于核对 x-token 的非空口令或口令数组，空数组拒绝所有请求
 * @returns {Server} 尚未监听的本机服务
 * @example
 * const server = createServer([process.env.GREET_TOKEN, process.env.OLD_GREET_TOKEN]);
 * server.listen(0);
 */
export function createServer(tokens) {
  const isValidToken = createTokenValidator(tokens);
  return new LocalServer((request, response) => {
    if (!isValidToken(request.headers["x-token"])) {
      return response.writeHead(403).end();
    }

    const queryStart = request.url.indexOf("?");
    const path = queryStart === -1 ? request.url : request.url.slice(0, queryStart);
    if (request.method !== "GET" || path !== "/greet") {
      return response.writeHead(404).end();
    }

    const query = queryStart === -1 ? "" : request.url.slice(queryStart);
    const name = new URLSearchParams(query).get("name");
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end(name === null ? greet() : greet(name));
  });
}
