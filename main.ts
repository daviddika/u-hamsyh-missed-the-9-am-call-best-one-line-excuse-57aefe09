// Missed the 9 AM Call? Best One-Line Excuse Wins — make.fun entry.
//
// The excuse itself lives in entry.txt beside this file, so the line can
// be read and judged on its own. This program only checks that the line
// still obeys the bounty gate and copies it, byte for byte, to the
// output folder the grader reads. Nothing here is random, timed, or
// fetched: run it twice and the two outputs are identical, which is
// what the deterministic-run check wants.
//
// Gate, from the kit's competition.yaml: /output/entry.txt must be
// UTF-8 text of 1 to 120 characters, not only whitespace. The judge
// brief adds the softer rules the text was written to: one line someone
// would actually send after missing a 9 AM call, believable enough that
// a real person could have lived it that morning, a fresh punch inside
// the line, tight wording, and none of the worn alarm-clock, traffic,
// or oversleeping standards. Our line earns the miss with a concrete
// morning picture — slippers, a bin bag, a locked door — then lands
// its punch on the only witness indoors: a cat who pays no rent, holds
// the warm side of the door, and is in no hurry to help anyone.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// entry.txt sits beside main.ts wherever the repo is checked out, so
// resolve it from this module's own URL rather than the working
// directory, which the sandbox does not promise to keep anywhere in
// particular.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

// Read as UTF-8 text; a decode failure here would mean the file is not
// the plain line we committed, and failing loudly beats writing junk.
const text = readFileSync(sourcePath, "utf8");

// Count characters the way a reader would (code points), not UTF-16
// code units, so an astral character could never sneak past the
// limit. The trailing newline is part of the file, so it counts too —
// our line is short enough that this never comes close to mattering.
const charCount = [...text].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`entry.txt must be 1-120 characters, got ${charCount}`);
}
if (text.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}

// One line means one line: reject embedded newlines so the excuse can
// never quietly grow a second sentence or a stray blank paragraph.
const body = text.replace(/\n$/, "");
if (body.includes("\n") || body.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}

// The grader reads /output/entry.txt; MAKEFUN_OUTPUT_DIR lets the same
// program be test-run into a scratch folder without touching /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

// A one-line receipt for the run log: where it went and how long it was.
console.log(`wrote ${join(outDir, "entry.txt")} (${charCount} chars)`);
