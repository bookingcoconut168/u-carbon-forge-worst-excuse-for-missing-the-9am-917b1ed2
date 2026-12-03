import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Sorry I missed standup - my alarm went off, I snoozed it in my sleep, and woke up convinced it was Saturday until my laptop reminded me it was Monday.";

// Gate: entry must be 1-280 chars, a single sentence, reads as a Slack message.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
