// One Line, One Whole Story — entry program.
//
// Writes exactly one line holding a complete tiny story to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the gate wants UTF-8 text of
// 1 to 240 characters, not only whitespace, on a single line).
//
// The story: a named person (night nurse Ana), a ritual repeated
// for nine years, a change tonight, and an ending that lands in
// the final words — the boy who never woke is standing at the
// nurses' station asking for another mint.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Every night for nine years, night nurse Ana left a mint on Room 12's pillow for the boy who never woke; tonight the pillow was empty, the mint was gone, and the boy was standing at the nurses' station asking for another.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Self-check gate, mirroring the kit RULES gate.
const text = STORY.trim();
if (text.length < 1 || text.length > 240) {
  throw new Error(`entry length ${text.length} is outside the 1-240 gate`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (text !== STORY) {
  throw new Error("entry has leading or trailing whitespace");
}

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file content is exactly the one line,
// so the gate's 1-240 character count reads the story itself.
writeFileSync(outFile, text, "utf8");
console.log(`wrote ${text.length} chars to ${outFile}`);
