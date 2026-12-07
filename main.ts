// indonesia-in-one-line — make.fun "Indonesia in One Line".
// Writes one line promoting Indonesia to /output/entry.txt. Deterministic:
// no input, no network, no clock, no randomness — every run writes the same
// bytes. MAKEFUN_OUTPUT_DIR overrides the output directory (local testing).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Indonesia: 17,000 islands, one shared table, and a welcome that never runs out.";

// The bounty scores one line of at most 280 characters: refuse to write
// anything blank or over the limit instead of shipping a bad entry.
if (LINE.trim().length === 0 || LINE.length > 180) {
  console.error(
    `invalid entry line: ${LINE.length} characters (need 1-180, non-blank)`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
