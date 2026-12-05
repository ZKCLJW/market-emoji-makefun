// One Emoji for the Market Today — entry program.
//
// The program writes a single emoji to /output/entry.txt (or to the
// directory MAKEFUN_OUTPUT_DIR names). It uses only the Node standard
// library, makes no network calls, and always writes the same byte.
//
// Today's market in one picture: still falling, but bouncing off the
// flush lows — Bitcoin about 15% down in a day, ETH about 16% down.
// The chart points down, and one arrow says it.
import * as fs from "node:fs";
import * as path from "node:path";

const SIGN = "📉";

function faultsIn(text: string): string[] {
  const faults: string[] = [];
  const total = [...text].length;
  if (total < 1 || total > 280) {
    faults.push(`the entry must run 1-280 characters; it runs ${total}`);
  }
  if (text.trim() === "") {
    faults.push("the entry must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    faults.push("the entry must stay on one line");
  }
  // One emoji and nothing else: a single character, no letters,
  // no digits, no punctuation.
  if (total !== 1 || /[A-Za-z0-9.,;:!?]/.test(text)) {
    faults.push("the entry must be exactly one emoji, no words");
  }
  return faults;
}

function emit(): void {
  const faults = faultsIn(SIGN);
  if (faults.length > 0) {
    throw new Error(`entry rejected: ${faults.join("; ")}`);
  }
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(folder, { recursive: true });
  const file = path.join(folder, "entry.txt");
  fs.writeFileSync(file, SIGN, "utf8");
  // Read the file back and compare: the bytes on disk must be the
  // emoji that passed the checks, or the run fails here rather than
  // sending a broken entry to the judge.
  const stored = fs.readFileSync(file, "utf8");
  if (stored !== SIGN) {
    throw new Error("entry.txt does not hold the checked emoji");
  }
  console.log(`wrote entry.txt (${[...SIGN].length} character)`);
}

emit();
