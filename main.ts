// One Sentence to Grow AgentQuest
// Writes a single growth idea (one sentence) to entry.txt inside the output folder.
//
// The idea: make the streak itself the reward. A badge that levels up on every
// daily return — and visibly drops a level on a missed day — turns "come back
// tomorrow" from a reminder into something the user does not want to lose.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-sentence entry. Keep this text exactly as written: it is the entry.
const SENTENCE =
  "Turn every daily check-in into a streak badge that levels up each day you return and drops a level when you skip, so the badge itself becomes the reason to come back tomorrow.";

// Gate: the sentence must be non-empty UTF-8 text of 1-240 characters.
if (SENTENCE.trim().length === 0 || SENTENCE.length > 240) {
  throw new Error(
    `Sentence must be 1-240 characters, got ${SENTENCE.length}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
