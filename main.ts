import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, 2027 — a single bold sentence predicting Bitcoin in 2027.
// Fixed text, no randomness, no network: the same bytes on every run.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space — this entry is 132 characters, no trailing newline.
const ENTRY =
  "In 2027, Bitcoin passes $250,000, and everyone who panic-sold at $45,000 this December will still be explaining why they were right.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
