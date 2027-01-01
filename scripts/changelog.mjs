// CI only: a change to src/ needs a line in CHANGELOG.md.
import { execFileSync } from "node:child_process";
const files = execFileSync("git", ["diff", "--name-only", `origin/${process.argv[2]}...HEAD`], { encoding: "utf8" }).split("\n");
if (files.some((f) => f.startsWith("src/")) && !files.includes("CHANGELOG.md")) {
  console.error("src/ changed but CHANGELOG.md has no new entry. Add one line under '## Unreleased'.");
  process.exit(1);
}
console.log("changelog ok");
