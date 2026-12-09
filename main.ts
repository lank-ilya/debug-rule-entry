// A single debugging rule: reproduce first, fix second.
// The grader runs this and reads entry.txt out of the output folder
// (or wherever MAKEFUN_OUTPUT_DIR points), so the rule has to land in one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const debuggingRule =
  "Before you change any code, make the bug happen on demand — if you can't reproduce it, you're guessing, and guessing is how a ten-minute fix eats your afternoon.";

function main(): void {
  const trimmed = debuggingRule.trim();
  const singleSentenceShape =
    trimmed.length >= 1 && trimmed.length <= 200 && !debuggingRule.includes("\n");
  if (!singleSentenceShape) {
    throw new Error("debugging rule must be one line of 1 to 200 characters");
  }

  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(resolve(targetDir, "entry.txt"), debuggingRule, "utf8");
}

main();
