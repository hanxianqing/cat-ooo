// Cat's Out-of-Office — one line, written to /output/entry.txt.
// The joke: Mittens the cat sets the auto-reply while its owner is on
// vacation, and the email has already been knocked off the desk 14
// times. One line, 146 characters, inside the 200-character gate.
// No network, no randomness: the line is a literal in this file, so
// every run writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Out of office until the red dot is caught: your email was knocked off the desk 14 times and will be answered by my human in 2027, maybe. — Mittens";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-200 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt: ${LINE.length} characters`);
