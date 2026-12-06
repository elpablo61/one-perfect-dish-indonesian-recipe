import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Perfect Dish: The Indonesian Recipe Bounty
// A single concrete Indonesian recipe, clear enough to cook from:
// amounts, timings, heat levels and doneness cues in one line.
const entry =
  "At 5am in Yogyakarta, Sari heats your wok till it smokes. 2 tbsp oil, " +
  "3 garlic cloves and 2 shallots, 30 seconds. 1 cup cold rice, 1 tbsp " +
  "kecap manis, 1 tsp sambal, crack in 1 egg, toss 3 minutes till grains " +
  "leap and smell of caramelised shallot. Serve with cucumber and kerupuk.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// The gate allows 1–1000 UTF-8 characters; fail loudly rather than
// submitting an over-long entry.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`Entry is ${entry.length} characters; gate allows 1-1000.`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
