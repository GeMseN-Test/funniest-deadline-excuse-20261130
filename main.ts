import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Deadline Excuse — one line, 89 characters.
// First-person voice, one concrete detail (11:59, 99%), judgement twist at the end.
const LINE =
  "I hit send at 11:59, the upload bar froze at 99%, and I watched it like it owed me money.";

// The gate: entry.txt must hold 1–120 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-120 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the line, 89 bytes.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
