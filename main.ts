import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One rule for the bug that lies to you: a call that reports success
// while nothing actually happened.
function debugRule(): string {
  return "When a call returns success, verify the effect it was supposed to cause — a silent failure lies to you, and every log you add after that chases a ghost.";
}

const line = debugRule();
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
