// Standup Alibi Sprint — main.ts
// Writes exactly one line (the entry) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, no dependencies. Throws if MAKEFUN_OUTPUT_DIR is unset.

import { writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const ENTRY =
  "Sorry I missed standup \u2014 my cat sat on my keyboard and emailed our CEO a resignation letter, so I spent the morning negotiating his severance package.";

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back self-check: the file must hold exactly the entry, one line,
// 1-180 characters, no trailing newline.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("entry.txt read-back mismatch");
if ([...back].length < 1 || [...back].length > 180) {
  throw new Error("entry.txt length out of gate range");
}
if (back.includes("\n")) throw new Error("entry.txt must be a single line");
// Extended self-check: the line must actually be a standup excuse, with no
// trailing whitespace and a single terminal period.
if (!/standup/i.test(back)) throw new Error("entry is not a standup excuse");
if (back !== back.trim()) throw new Error("entry.txt has leading/trailing whitespace");
if (!back.endsWith(".")) throw new Error("entry.txt must end with a period");
