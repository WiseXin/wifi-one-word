// One word for your Wi-Fi.
// Writes the word to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
// Deterministic: the same word, byte for byte, every run.
// The competition wants exactly one word, so the program refuses to ship
// anything with a space in it, and caps it at 30 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The signal is there, then it isn't, then it is again at 3 a.m. —
// present enough to see, never there when you need it.
const ENTRY = "Haunted";

const MAX_CHARS = 30;
if ([...ENTRY].length > MAX_CHARS) {
  throw new Error(
    `entry is ${[...ENTRY].length} characters, over the ${MAX_CHARS} limit`,
  );
}
if (ENTRY.trim().split(/\s+/).length !== 1) {
  throw new Error(`entry must be exactly one word, got: ${ENTRY}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Read it back: the file the judge reads must be exactly the word above.
if (readFileSync(outPath, "utf8") !== ENTRY + "\n") {
  throw new Error(`wrote ${outPath} but its bytes do not match the entry`);
}
console.log(ENTRY);
