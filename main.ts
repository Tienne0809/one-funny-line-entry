// One Funny Line — deterministic entry writer.
// Writes one fixed, original one-liner to /output/entry.txt on every run.
// No input, no randomness, no network, no environment reads: the same
// bytes come out every time, which is what the gate and the judge grade.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I asked my GPS for the meaning of life. It said 'recalculating' — the most honest answer I've ever heard.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
