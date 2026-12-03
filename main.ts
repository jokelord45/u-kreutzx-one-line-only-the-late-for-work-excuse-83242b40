import { mkdirSync, writeFileSync } from "node:fs";

const line = "I got stuck behind a goldfish's funeral procession, and overtaking felt disrespectful.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
