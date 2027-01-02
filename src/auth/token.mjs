import { createHash, timingSafeEqual } from "node:crypto";

function digest(token) {
  // 保留字符串的每个 UTF-16 码元，并让不同长度的口令也能按等长摘要比较。
  return createHash("sha256").update(token, "utf16le").digest();
}

/**
 * 判断请求口令是否与任一配置口令完全匹配，区分大小写。
 * @param {string | undefined} token 请求口令
 * @param {string[]} tokens 非空口令列表，空数组拒绝所有请求
 * @returns {boolean} 是否允许访问
 * @example
 * isAllowed(request.headers["x-token"], [newToken, oldToken]);
 */
export function isAllowed(token, tokens) {
  return createTokenValidator(tokens)(token);
}

/**
 * 创建区分大小写的口令校验函数，创建后不受原数组变化影响。
 * @param {string | string[]} tokens 单个非空口令或口令数组
 * @returns {(value: string | undefined) => boolean} 请求头校验函数
 * @example
 * const isValidToken = createTokenValidator(process.env.GREET_TOKEN);
 * isValidToken(request.headers["x-token"]);
 */
export function createTokenValidator(tokens) {
  const digests = Array.from(Array.isArray(tokens) ? tokens : [tokens], (token) => {
    if (typeof token !== "string" || token.length === 0) {
      throw new TypeError("口令必须是非空字符串");
    }
    return digest(token);
  });

  return (value) => {
    if (typeof value !== "string" || value.length === 0) return false;
    const actual = digest(value);
    let matched = 0;
    // 即使命中首项也要比较其余口令。
    for (const expected of digests) {
      matched |= timingSafeEqual(actual, expected);
    }
    return Boolean(matched);
  };
}
