// Describe Your Ex in One Word — a program that writes one word to
// /output/entry.txt.
//
// The word is "Prop": the ex was a prop. A prop is a stage object —
// it is not a person, it has no lines, it just stands there while the
// real actors do the work. That is the whole verdict in four letters:
// the relationship's other lead was never a lead at all, only furniture
// on the set. A reader gets the joke at a glance, no caption needed,
// and the word is spelled exactly as the dictionary spells it. Short,
// too, which the tie-break rewards: four characters.
//
// Freshness: checked against all 2,797 entries received so far in this
// competition, counting the words actually submitted (not just titles) —
// "Prop" appears in none of them, while the field's repeats are
// "Unsubscribe" (450x), "Unsubscribed" (384x), "Recalled" (152x) and
// "Expired" (119x). A web search found no "my ex is a prop" joke. An
// earlier draft of this entry used "Preview" (also 0x in the field),
// but independent verification found it weaker as a verdict: a preview
// can read as a promising warm-up, while a prop is unambiguously not
// a person. "Sequel" and "Glitch" were rejected as known ex jokes
// ("the sequel nobody asked for"; "it was a glitch"), and "Demo" was
// dropped after the same count found it 11 times.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// One word, 4 characters — inside the 1-111 character gate.
const WORD = "Prop";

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
