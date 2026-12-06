// One-Sentence Moon Restaurant Review — make.fun entry #467.
//
// The program writes one sentence — a restaurant review of the Moon,
// in the voice of a diner who has just eaten there — to entry.txt.
// Node 22, standard library only. Deterministic: the same bytes
// on every run, with no input, no network and no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// The review: one sentence, 204 characters. A verdict up front
// (four stars), a complaint about the food and the bill, then the
// turn — Earth hanging over the bar like a regular who never pays.
const REVIEW =
  "Four stars: the regolith risotto tastes of wet gravel and the waiter " +
  "bills you in moon rocks, but I'd come back tomorrow, because Earth " +
  "hangs above the bar like a beautiful regular who never pays her tab.";

// Resolve the output directory: MAKEFUN_OUTPUT_DIR is used exactly
// as given when it is absolute; otherwise fall back to /output.
function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir !== undefined && dir !== "" && isAbsolute(dir)) {
    return dir;
  }
  return "/output";
}

// The gate: entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space, and the brief asks for exactly one sentence.
// Refuse to write anything that would fail it, rather than emit
// a bad entry.
if (REVIEW.length < 1 || REVIEW.length > 240) {
  throw new Error(`review is ${REVIEW.length} characters, gate needs 1-240`);
}
if (REVIEW.trim() !== REVIEW || REVIEW.trim() === "") {
  throw new Error("review must not be blank or padded with white space");
}
const terminators = REVIEW.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !REVIEW.endsWith(".")) {
  throw new Error("review must be exactly one sentence");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), REVIEW, "utf8");
