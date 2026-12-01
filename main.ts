// The Funniest Deadline Excuse — u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
// One original one-liner, written fresh for this competition.
// The program's only job: write the line to <output dir>/entry.txt.
// The harness sets MAKEFUN_OUTPUT_DIR; the grader's sandbox uses /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I emailed it yesterday, to myself, from the wrong account, with no attachment.";

// Shorter backup line, used only if the main line ever fails the gate:
// same joke shape (a small office disaster, told out loud), kept short
// so it always fits the 120-character limit.
const FALLBACK_EXCUSE =
  "The printer jammed, the Wi-Fi died, and the deadline left without me.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only white space, on a single line.
function isValidLine(line: string): boolean {
  return (
    line.length >= 1 &&
    line.length <= 120 &&
    line.trim().length > 0 &&
    !/[\r\n]/.test(line)
  );
}

const line = isValidLine(EXCUSE) ? EXCUSE : FALLBACK_EXCUSE;
if (!isValidLine(line)) {
  throw new Error("no valid excuse line to write");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);
