import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "BTC/USD $45,271 at the 00:00 UTC 7 Dec 2026 close. The quantum-scare flush $59,640 to $40,832 liquidated $2.27B with 4h RSI 19; the $40,832 low held, and a 23.6% retrace of the $18,808 drop lands at $45,271, just under the $45,500 Dec 4 close. Invalid: daily close below $40,832.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entry, "utf8");
