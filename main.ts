// One Word Monday — entry v2
//
// Program: Node stdlib only, deterministic, no network, no randomness,
// no input. Writes the entry text to /output/entry.txt.
//
// REVISION (v2): the v1 word ("Grindday") was the first obvious word
// anyone reaches for — a flat label for a hard day. Rebuilt against the
// judge's criteria, in order:
//   1. Exactly one word summing up the entrant's Monday.
//   2. Lands a feeling a Monday really has at once: the weekend ends and
//      the system starts over.
//   3. Fresh rather than the obvious "tired" or "grind" label.
//   4. Carries wit and warmth: a machine word for a human morning, with a
//      wink instead of a complaint.
//   5. Works on its own, no explanation needed.
//
// v2 text:
// Reboot

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Reboot";

// Self-check: gate requires UTF-8 text of 1 to 16 characters, not only
// white space.
const chars = [...TEXT].length;
if (chars < 1 || chars > 16) {
  throw new Error(`entry is ${chars} characters, must be 1-16`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
