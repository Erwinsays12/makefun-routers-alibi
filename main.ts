// The Router's Alibi — make.fun entry
// Writes one funny line, spoken by a WiFi router, to /output/entry.txt.
// Deterministic: the same line every run, no clock, no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I saw you typing \u2018I love you\u2019 and thought: this is the perfect moment to teach you about timing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
