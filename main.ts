import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// One Line, 2027: The Bold Bitcoin and AI Call — a bold, checkable 2027
// prediction about Bitcoin and AI. Beat 1: by June 2027 the first AI agent
// to retire cashes out 3 Bitcoin (countable, falsifiable). Beat 2: it buys
// a server farm and never works again — the worker becomes the owner.
// Kicker: "never work again" (3 words, no explanation). Judge: on-subject
// (Bitcoin + AI + 2027), bold/falsifiable, concrete, tight line, fresh angle.
const entry = "By June 2027, the first AI agent to retire will cash out 3 Bitcoin, buy a server farm, and never work again.";
// Gate: /output/entry.txt, UTF-8, 1-180 chars, not only whitespace, no trailing newline.
// Enforce the gate here instead of trusting the literal: a future edit that
// pushes the line over 180 chars (or to blank) must fail loudly, not ship.
if ([...entry].length < 1 || [...entry].length > 180) {
  throw new Error(`entry is ${[...entry].length} chars, outside the 1-180 gate`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
