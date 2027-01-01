/**
 * 按传入顺序问候所有人，未传入名字时返回通用问候语。
 * @example
 * greet(); // "Hello!"
 */
export function greet(...names) {
  if (names.length === 0) return "Hello!";
  if (names.length === 1) return `Hello, ${names[0]}!`;

  const lastName = names.pop();
  return `Hello, ${names.join(", ")} and ${lastName}!`;
}
