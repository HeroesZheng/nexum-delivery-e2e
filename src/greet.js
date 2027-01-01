/** Returns a greeting for a person. */
export function greet(name) {
  const displayName = typeof name === "string" ? name.trim() : name;
  return `Hello, ${displayName}!`;
}
