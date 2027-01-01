/** 按传入顺序问候一个或多个人。 */
function greetAll(...names) {
  if (names.length < 2) return `Hello, ${names[0]}!`;

  const lastName = names.pop();
  return `Hello, ${names.join(", ")} and ${lastName}!`;
}

/** Returns a greeting for one or more people. */
export function greet(...names) {
  return greetAll(...names.slice(0, 5));
}
