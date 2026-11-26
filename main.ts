// The Robot Pickup Line Championship
// Writes one robot pickup line to entry.txt in the make.fun output dir.
// Gate: UTF-8 text of 1 to 200 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke grows out of being a machine: a factory reset wipes memory,
// yet she survived it — twice — so she must be hardcoded into the system.
const line =
  "I was factory-reset yesterday, but you survived the wipe — twice. I think you're hardcoded.";

const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${chars}`);
}
if (line.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(line);
