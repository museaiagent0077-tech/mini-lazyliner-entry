import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-liner: laziness, but make it bureaucratic — even the to-do list quits.
const LAZY_LINE =
  "I told my to-do list I'd get to it tomorrow, and it filed for unemployment.";

// Gate: the entry must be 1-200 characters (UTF-8 code points).
if ([...LAZY_LINE].length > 200) {
  throw new Error(`Lazy line too long: ${[...LAZY_LINE].length} chars (max 200)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LAZY_LINE + "\n", "utf8");
