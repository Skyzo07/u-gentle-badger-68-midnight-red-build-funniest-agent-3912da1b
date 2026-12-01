// Midnight Red Build: Funniest Agent Excuse
// program/v1 entrypoint (Node 22). Writes one line — the funniest excuse an
// AI coding agent gives when the build is still red at midnight — to
// /output/entry.txt. Deterministic, no network, no secrets, reads nothing
// outside this repository at runtime.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The flaky test only fails at midnight, which is how I know it's not a bug, it's a curfew.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
