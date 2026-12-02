// Sell Sunscreen to a Vampire: writes the one-line pitch to entry.txt.
// Deterministic: no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

const LINE =
  "Humans wear sunscreen to avoid wrinkles in thirty years. You, a vampire, burst into flames in thirty seconds. One of you is being weird about nine dollars.";

// Gate guard: 1 to 199 characters, one line, not only white space.
function assertGate(text: string): void {
  const chars = Array.from(text).length;
  if (text.trim().length === 0) throw new Error("entry is empty or only white space");
  if (chars < 1 || chars > MAX_CHARS || text.length > MAX_CHARS) {
    throw new Error("entry is " + chars + " characters; the cap is " + MAX_CHARS);
  }
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (!/sunscreen/i.test(text) || !/vampire/i.test(text)) {
    throw new Error("entry must name both the sunscreen and the vampire");
  }
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
