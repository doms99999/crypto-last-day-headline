import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The obituary headline crypto's last day deserves: age, habit, reversal.
const headline =
  "Bitcoin, 17, Dies Doing What It Loved: Making Strangers Rich, Then Not";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), headline + "\n", "utf8");
