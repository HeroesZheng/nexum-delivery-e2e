/**
 * 按空白分隔姓名，依次拼接每段的大写首字符。
 * @param {string} name 姓名
 * @returns {string} 姓名缩写，空字符串或纯空白输入返回空字符串。
 * @example
 * initials("Ada Lovelace"); // "AL"
 */
export function initials(name) {
  const parts = name.match(/\S+/gu) ?? [];
  return parts.map(([first]) => first.toUpperCase()).join("");
}
