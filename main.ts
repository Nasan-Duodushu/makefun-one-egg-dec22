import { mkdirSync, writeFileSync } from "node:fs";

// One egg, one trick: the fat it fries in does all the upgrading.
const steps = [
  "Fry the egg in chili crisp",
  "slide it onto yesterday's rice with a squeeze of lime",
  "breakfast tastes like you planned it all week",
] as const;

const line = `${steps[0]}, ${steps[1]}, and ${steps[2]}.`;

if (line.length >= 180 || line.includes("\n")) {
  throw new Error(`line out of bounds: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${line.length} chars: ${line}`);
