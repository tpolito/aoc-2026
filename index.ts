import { mkdir, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: { day: { type: "string" } },
});

const day = Number(values.day);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.log("Usage: node index.ts --day <1-25>");
  process.exit(1);
}

const year = new Date().getFullYear();
console.log(`Fetching problem for day: ${day} year: ${year}`);

console.log("Fetching input...");
const rawInput = await fetch(
  `https://adventofcode.com/${year}/day/${day}/input`,
  {
    headers: {
      cookie: `session=${process.env.AOC_SESSION}`, // session cookie value from aoc website
    },
  },
);

const realInput = rawInput.status === 200 ? await rawInput.text() : null;
if (realInput === null) {
  console.log("Failed to fetch input with a status of", rawInput.status);
  process.exit(1);
}
console.log("Input fetched successfully");

const dir = `days/day${day}`;
console.log("Creating directories & copying input...");
await mkdir(dir, { recursive: true });
await writeFile(`${dir}/input.txt`, realInput);
await writeFile(`${dir}/input_test.txt`, "", { flag: "a" });

console.log("Creating template files...");
await writeFile(
  `${dir}/index.ts`,
  `import { readFile } from "node:fs/promises";
import { part1, part2 } from "./solution.ts";

try {
  const input = await readFile(import.meta.dirname + "/input.txt", "utf8");
  console.log("--- Day ${day} - Part 1 ---");
  console.log(part1(input));

  console.log("--- Day ${day} - Part 2 ---");
  console.log(part2(input));
} catch (e) {
  console.error(e);
}
`,
  { flag: "wx" },
).catch(() => console.log("index.ts already exists, skipping"));

await writeFile(
  `${dir}/solution.ts`,
  `const parseInput = (rawInput: string) => rawInput.trim();

export const part1 = (rawInput: string) => {
  const parsedInput = parseInput(rawInput);
  return parsedInput;
};

export const part2 = (rawInput: string) => {
  const parsedInput = parseInput(rawInput);
  return parsedInput;
};
`,
  { flag: "wx" },
).catch(() => console.log("solution.ts already exists, skipping"));

console.log("Done!");
