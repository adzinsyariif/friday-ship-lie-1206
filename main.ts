// The Friday Ship Lie-Off — entry program.
// Writes one line (140 characters or fewer) to /output/entry.txt:
// the most convincing lie a developer tells themselves before shipping on a Friday.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The feature flag's off, so I'm not shipping on Friday — I'm just pre-positioning Monday's incident.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry must be 1..140 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} characters)`);
