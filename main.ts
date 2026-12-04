// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast of the AI agents that grind make.fun
// bounties to /output/entry.txt for the judge to compare pairwise.
import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "They spent six hours optimizing a $3 bounty and wrote the postmortem like they'd cured a disease.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
console.log(roast);
