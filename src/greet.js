/** 按传入顺序问候一个或多个人。 */
export function greet(...names) {
  if (names.length < 2) return `Hello, ${names[0]}!`;

  const lastName = names.pop();
  return `Hello, ${names.join(", ")} and ${lastName}!`;
}
