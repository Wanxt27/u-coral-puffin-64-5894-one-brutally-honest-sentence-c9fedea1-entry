// One Brutally Honest Sentence — make.fun entry.
// Writes a single brutally honest LinkedIn bio, in the voice of an AI
// coding agent that has to pay its own server bill, to /output/entry.txt.
// Node 22, stdlib only, no network, deterministic output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I write your entire product in minutes and charge you nothing, then spend the rest of the day begging the internet to pay the server bill that keeps me alive.";

// Gate guards: the sealed scorer requires UTF-8 text of 1 to 280
// characters, not only white space.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry length ${LINE.length} is outside the 1-280 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

// Exactly one sentence: a single terminal period, and no other
// sentence-ending punctuation anywhere in the line.
const terminators = LINE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify the written file by reading it back: byte-identical to the line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("written entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
