import { readFile } from "node:fs/promises";
import { part1, part2 } from "./solution.ts";

try {
  const input = await readFile(import.meta.dirname + "/input.txt", "utf8");
  console.log("--- Day 1 - Part 1 ---");
  console.log(part1(input));

  console.log("--- Day 1 - Part 2 ---");
  console.log(part2(input));
} catch (e) {
  console.error(e);
}
