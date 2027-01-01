/** Returns a farewell with an optional name. */
export function farewell(name) {
  return name === undefined ? "Goodbye!" : `Goodbye, ${name}!`;
}
