import { mkdirSync, writeFileSync } from "node:fs";

// Gate: 1-159 chars, one-line programmer horoscope.
const entry = `Aries: the universe has scheduled your deploy for Friday, 4:59pm, and the stars decline to comment further.`;

if (entry.length < 1 || entry.length > 159) {
  throw new Error(`entry length ${entry.length} outside 1-159`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
