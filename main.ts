import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line to Your Past Self Before That Trade — the entry line, written
// verbatim to entry.txt in the output directory (MAKEFUN_OUTPUT_DIR,
// OUTPUT_DIR, or /output when run by the grader).
const line =
  "Past me, don't buy SOL at $259 — you'll sell it at $8 and call it tuition.";

// Gate check: the competition requires UTF-8 text of 1 to 280 Unicode
// code points, not only white space.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 280 || line.trim() === "") {
  throw new Error(`entry.txt gate failed: ${codePoints} code points`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
