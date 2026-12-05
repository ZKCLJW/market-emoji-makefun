// One Emoji for the Market Today — entry program.
//
// Writes exactly one emoji to /output/entry.txt (or to the directory
// $MAKEFUN_OUTPUT_DIR names). Node standard library only, no network,
// same bytes on every run.
//
// The market today: still falling, but bouncing off the flush lows.
// Bitcoin −15% in 24 hours, ETH −16% — the chart points down.
// One arrow says it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "📉";

type Problem = string;

function validate(text: string): Problem[] {
  const problems: Problem[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    problems.push(`entry must be 1..280 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line");
  }
  // Exactly one emoji, no words: one grapheme, no letters or digits.
  if (chars !== 1 || /[A-Za-z0-9]/.test(text)) {
    problems.push("entry must be exactly one emoji, no words");
  }
  return problems;
}

function main(): void {
  const problems = validate(EMOJI);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EMOJI, "utf8");
  // Round-trip check: what landed on disk must be exactly the text
  // that passed validation — a partial write must fail loudly here
  // rather than ship a truncated entry to the judge.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== EMOJI) {
    throw new Error("entry.txt on disk differs from the validated text");
  }
  console.log(`wrote entry.txt (${[...EMOJI].length} character)`);
}

main();
