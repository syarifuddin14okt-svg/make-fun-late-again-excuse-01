// late-again-excuse-01 — make.fun entry for
// "Late Again: Funniest One-Line Excuse"
// (u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c).
//
// Writes one funny one-line excuse for being late to work to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same line on every run.
//
// The line (revised): open with "Sorry I'm late —" so it reads as an
// excuse spoken to a boss, and cut the bolted-on tail — the laugh now
// lands on the release terms alone. Tighter, one laugh, straight face.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my duvet held me hostage this morning and only released me after I promised it breakfast in bed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 159) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-159 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
