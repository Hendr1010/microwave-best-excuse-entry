import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I spun it for three minutes straight — if it's still cold, that's between you and the soup. I did my laps.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("entry must be exactly one line with no leading/trailing whitespace");
}
if (Buffer.byteLength(entry, "utf8") > 280) {
  throw new Error(`entry must be at most 280 bytes, got ${Buffer.byteLength(entry, "utf8")}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
