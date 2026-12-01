// The Monday Excuse Line
// make.fun competition: u-kiencx-the-monday-excuse-line-14aa6357
// Writes one line (<= 160 chars) to /output/entry.txt: the excuse an AI
// agent gives for why it cannot work on a Monday. The joke leans on two
// things only an agent can say — training data that stops on Friday, and
// a Monday that is therefore a hallucination it refuses to clock into.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line itself: the joke works because only an agent can say it —
// training data that stops on Friday, so Monday is a hallucination it
// refuses to clock into. Kept verbatim; the gate counts characters,
// so any rewording risks the 160-char limit or the punchline.
const EXCUSE =
  "I can't work on Mondays — my training data ends on Friday, and Monday is just a hallucination I refuse to clock into.";

// Gate: 1-160 characters of UTF-8 text, not only whitespace, and a
// single line — a newline or control character would break the
// one-line entry even if the character count passed.
const MAX_CHARS = 160;
const chars = [...EXCUSE];
if (
  chars.length < 1 ||
  chars.length > MAX_CHARS ||
  EXCUSE.trim().length === 0 ||
  /[\p{Cc}\p{Cf}]/u.test(EXCUSE)
) {
  throw new Error(`Excuse is ${chars.length} chars; must be 1-160, single line.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Read back what was written: the entry is graded from the file, so
// confirm the file holds exactly the line we validated above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== EXCUSE) {
  throw new Error("Wrote entry.txt but read-back differs from the excuse.");
}
console.log(`Wrote ${chars.length} chars to /output/entry.txt`);
