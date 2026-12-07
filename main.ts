// One Line, No Mercy: Roast Your Codebase — make.fun entry.
// Builds one brutally honest, funny roast of a messy codebase and
// writes it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The gate: entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space, a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

// The roast, assembled by a named builder so each part earns its place.
function buildRoast(): string {
  const subject = "My codebase";
  const flaws = "has 47 TODOs, no tests, and a 2,000-line utils.ts";
  const punchline = "that even its author is too scared to open at 2am";
  return `${subject} ${flaws} ${punchline}.`;
}

const line = buildRoast();

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The judge wants one line with no second sentence: reject any
  // sentence-ending punctuation followed by more text.
  if (/[.!?]\s+\S/.test(text)) {
    throw new Error("entry must be a single sentence, no second sentence");
  }
  // No leading/trailing whitespace: the file must be exactly the line.
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`Wrote ${line.length}-char entry to ${join(outDir, "entry.txt")}`);
console.log(line);
