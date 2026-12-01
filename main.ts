// The Funniest Excuse for Skipping a Meeting
// (make.fun bounty u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
//
// Writes a single-line excuse to /output/entry.txt. The line must be
// UTF-8 text of 1 to 140 characters, so it is kept short, in one line,
// and free of any trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry, I can't make it — my Roomba escaped out the front door, and it's the only one in the house who knows the Wi-Fi password.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${[...EXCUSE].length} characters to /output/entry.txt`);
