// Last Words at 1 Percent — make.fun entry (program/v1).
// Writes one line of last words from a phone at 1% battery to /output/entry.txt.
// Gate (from RULES.txt): UTF-8 text, 1 to 200 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "My last act was deleting your search history. You're welcome. Goodbye at 1%.";

function selfCheck(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1..200 characters`);
  }
  if (!text.trim()) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

selfCheck(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Round-trip check: what the grader reads must be byte-for-byte the entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from ENTRY");
}
selfCheck(written);
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
