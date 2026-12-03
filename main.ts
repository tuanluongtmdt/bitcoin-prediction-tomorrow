// Bitcoin Prediction Price Tomorrow — a make.fun entry.
// The program writes one short forecast to /output/entry.txt:
// a specific Bitcoin price in USD for the close of 6 December 2026
// (the day after entries close, 5 December 2026), plus reasoning.
const fs = require("node:fs");
const path = require("node:path");

// Grounded 3 December 2026: BTC flushed ~12% to $52,000, its lowest
// since August 2024, breaking $60,000 support on post-quantum security
// fears; $52,000 held as the intraday low and forced selling looks
// exhausted, so a relief bounce toward the mid-range is likeliest,
// capped by the broken $60,000 resistance.
const ENTRY =
  "Bitcoin closes 6 December at $55,000. The 3 December flush to $52,000, lowest since August 2024, broke $60,000 support on post-quantum fears, but $52,000 held and selling looks exhausted, so a bounce to $55,000 is likeliest. Wrong if $52,000 breaks: then $48,000 follows.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });

// Gate: /output/entry.txt is UTF-8 text of 1 to 280 characters,
// not only white space.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  !ENTRY.trim() ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry fails the gate (${ENTRY.length} chars)`);
}
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
