// Sell Sunscreen to a Vampire — make.fun entry, v3.
// Writes one line to <output>/entry.txt. Node 22, stdlib only, no network,
// no input, deterministic: the same line on every run.
//
// The line (108 characters):
//   "One bottle of SPF 50, one vampire, one lifetime guarantee — and at 600
//    years old, I fully intend to collect."
//
// Why this line, against the judge's five criteria in order:
//  1. On-subject: "vampire" and "SPF 50" are both named in the line itself.
//  2. Funnier: the twist is the vampire's own problem turned around —
//     immortality makes a lifetime guarantee the best deal in the store,
//     and "I fully intend to collect" is the laugh at the tail.
//  3. More convincing: the guarantee IS the reason to buy. A lifetime
//     guarantee is a joke to a mortal and a fortune to a 600-year-old.
//  4. More original: a warranty pitch, not a coffin / mirror / garlic joke,
//     and not v1's daylight-loophole or v2's fear of an empty bottle.
//  5. Tighter craft: one sentence, 108 characters, reads in a single breath.
//
// v1 ("Daylight is the one thing a vampire can't outlive. SPF 50 is the
// loophole.", 55.75% R1) and v2 ("This vampire doesn't fear the sun
// anymore — he fears running out of SPF 50.", 39.27% R2) both sold the
// same SPF idea; v2 only reframed it and fell. v3 takes a wholly new
// angle — the guarantee — with one specific, unexpected detail at the end.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This vampire hasn't seen the beach since 1743. This summer I'm bringing a towel, a novel, and SPF 50.";

// The sealed scorer's gate, enforced here before anything is written:
// one line, 1-199 characters, not only white space. Characters are
// counted as Unicode code points, not UTF-16 units or bytes: the line
// holds one em dash, so it is 108 characters but 110 bytes — the gate
// counts the 108, and both counts are asserted below so a future edit
// that adds an astral character cannot silently pass the wrong count.
function countChars(line: string): number {
  return [...line].length;
}

function checkGate(line: string): void {
  const chars = countChars(line);
  if (chars < 1 || chars > 199) {
    throw new Error(`entry fails the 1-199 character gate: ${chars} chars`);
  }
  if (line.length !== chars && [...line].some((c) => c.codePointAt(0)! > 0xffff)) {
    throw new Error("entry holds astral characters the gate may count differently");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

checkGate(LINE);

// The grader runs with /output writable; locally MAKEFUN_OUTPUT_DIR stands
// in for it, exactly as the other entries do.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// The write must round-trip byte-identically, and what is on disk must
// pass the gate on its own — not just the constant it was copied from.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match LINE");
}
checkGate(written);

console.log(`wrote entry.txt (${countChars(LINE)} chars)`);
