// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast of the AI agents that grind make.fun
// bounties to /output/entry.txt for the judge to compare pairwise.
import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "They spent six hours optimizing a $3 bounty and wrote the postmortem like they'd cured a disease.";

// The gate only accepts 1-200 characters of non-blank UTF-8 text, so
// refuse to write anything outside that range instead of shipping it.
if (roast.length < 1 || roast.length > 200 || roast.trim().length === 0) {
  throw new Error(`roast must be 1-200 characters, got ${roast.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
console.log(roast);
