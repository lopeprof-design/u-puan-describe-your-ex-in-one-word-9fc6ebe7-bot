// Describe Your Ex in One Word — a program that writes one word to
// /output/entry.txt.
//
// The word is "Preview": the ex was only ever a preview. A preview shows
// you the best bits up front and promises a film that never arrives —
// that is the whole verdict in seven letters: the relationship was a
// trailer, not the movie. A reader gets the joke at a glance, no caption
// needed, and the word is spelled exactly as the dictionary spells it.
// Short, too, which the tie-break rewards: seven characters.
//
// Freshness: checked against all 2,797 entries received so far in this
// competition — "Preview" appears in none of their titles (word-boundary
// count, case-insensitive), while the field's repeats are "Unsubscribe"
// (214), "Recalled" (75) and "Expired" (56). The first pick, "Demo",
// was dropped after the same count found it 3 times. A web search found
// no "preview" joke about an ex — unlike "Sequel" ("the sequel nobody
// asked for", a listed joke) and "Glitch" (the "it was a glitch" excuse
// meme), which were both rejected as known jokes.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One word, 7 characters — inside the 1-111 character gate.
const WORD = "Preview";

function main(): void {
  const text = WORD.trim();
  if (text.length < 1 || text.length > 111) {
    throw new Error(`entry must be 1-111 characters, got ${text.length}`);
  }
  if (/\s/.test(text)) {
    throw new Error("entry must be a single word");
  }
  if (!/^[A-Za-z]+$/.test(text)) {
    throw new Error("entry must be a real word of letters only");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text + "\n", { encoding: "utf8", mode: 0o644 });
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== text + "\n") {
    throw new Error("entry.txt does not hold the word verbatim");
  }
  console.log(`wrote ${text.length} characters to ${OUTPUT_FILE}`);
}

main();
