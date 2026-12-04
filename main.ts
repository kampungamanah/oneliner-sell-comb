import { mkdirSync, writeFileSync } from "node:fs";

// One-line sales pitch: an umbrella sold to a fish.
// Dead straight offer (thing, price, deal, guarantee) with the laugh
// landing in the last few words, on the mismatch itself — the two-for-one
// deal is the reason he "needs two".
const line =
  "This umbrella is only $9.99, two-for-one today — windproof, guaranteed dry, folds small enough for your gills. Sir, you're a fish, which is exactly why you need two.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
