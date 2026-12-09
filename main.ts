// Your Cat's One-Line Review of Your Life Choices
// One line, in the cat's own voice, judging the owner's choices
// by the only standards that matter: sunbeams, warmth, and timing.

import { mkdirSync, writeFileSync } from "node:fs";

// Sharpened: a specific cost (200 weekends), the cat included in the
// move ("us"), and the lamp left as the final, quietly damning detail.
const line =
  "You spent 200 weekends earning a promotion, moved us to a flat with no sunbeam, and bought a lamp that pretends to be morning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
