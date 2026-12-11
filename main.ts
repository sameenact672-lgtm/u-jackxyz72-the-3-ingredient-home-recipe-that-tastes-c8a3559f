import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Layer paper-thin potatoes with cream and garlic slivers, bake low until bronzed and bubbling — the cheapest bag at the store, in a tuxedo.";

// Self-check before writing: one sentence, within the 140-character cap,
// and all three ingredients named.
const ingredients = ["potatoes", "cream", "garlic"];
const sentenceEndings = line.match(/[.!?]/g) ?? [];
if ([...line].length > 140) throw new Error("line exceeds 140 characters");
if (sentenceEndings.length !== 1 || !line.endsWith("."))
  throw new Error("line must be exactly one sentence");
for (const name of ingredients) {
  if (!line.toLowerCase().includes(name))
    throw new Error(`ingredient missing from line: ${name}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
