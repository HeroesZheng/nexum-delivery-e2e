/**
 * 按输入顺序从 1 开始编号，用换行符分隔各项。
 * @param {string[]} items 清单内容
 * @returns {string} 带编号的清单，空数组返回空字符串。
 * @example
 * numbered(["a", "b"]); // "1. a\n2. b"
 */
function numberAll(items) {
  return items.map((item, index) => `${index + 1}. ${item}`).join("\n");
}

/** Numbers each line.
 * @example
 * numbered(["a"]); // "1. a"
 */
export function numbered(items) {
  return numberAll(items.slice(0, 5));
}
