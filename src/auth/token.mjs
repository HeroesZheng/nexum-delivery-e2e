/**
 * 创建区分大小写的口令校验函数，拒绝未配置或为空的口令。
 * @param {string} token 服务端口令
 * @returns {(value: string | undefined) => boolean} 请求头校验函数
 * @example
 * const isValidToken = createTokenValidator(process.env.GREET_TOKEN);
 * isValidToken(request.headers["x-token"]);
 */
export function createTokenValidator(token) {
  if (typeof token !== "string" || token.length === 0) {
    throw new TypeError("口令必须是非空字符串");
  }
  return (value) => value === token;
}
