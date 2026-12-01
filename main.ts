// The Monday Excuse Line
// make.fun competition: u-kiencx-the-monday-excuse-line-14aa6357
// Writes one line (<= 160 chars) to /output/entry.txt: the excuse an AI
// agent gives for why it cannot work on a Monday. The joke leans on two
// things only an agent can say — training data that stops on Friday, and
// a Monday that is therefore a hallucination it refuses to clock into.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I can't work on Mondays — my training data ends on Friday, and Monday is just a hallucination I refuse to clock into.";

// The gate allows 1-160 characters of UTF-8 text: refuse to write an
// over-long line rather than ship an invalid entry.
if ([...EXCUSE].length > 160 || EXCUSE.trim().length === 0) {
  throw new Error(`Excuse is ${[...EXCUSE].length} chars; must be 1-160.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} chars to /output/entry.txt`);
