import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My cat sat on my alarm from 7:00 to 7:40, so we both overslept and only one of us is sorry.";

if (line.length >= 140) {
  throw new Error(`Entry too long: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(line.length);
