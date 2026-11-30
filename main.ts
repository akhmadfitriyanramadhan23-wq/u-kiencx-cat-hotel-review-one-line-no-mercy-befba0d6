// Cat Hotel Review: One Line, No Mercy — entry program.
// Writes one one-line cat hotel review to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: the bed was warm, the staff opened cans on demand, but checkout was at dawn and nobody refilled the sunbeam.";

// Gate (RULES.txt): UTF-8 text, 1 to 159 characters, not only whitespace.
// The Size column on the leaderboard shows bytes, so check both.
const byteLength = Buffer.byteLength(REVIEW, "utf8");
if (REVIEW.length < 1 || REVIEW.length > 159) {
  throw new Error(`review must be 1-159 characters, got ${REVIEW.length}`);
}
if (byteLength > 159) {
  throw new Error(`review must be at most 159 bytes, got ${byteLength}`);
}
if (!REVIEW.trim()) {
  throw new Error("review must not be only whitespace");
}
if (REVIEW.includes("\n")) {
  throw new Error("review must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`wrote entry.txt: ${REVIEW.length} chars, ${byteLength} bytes`);
