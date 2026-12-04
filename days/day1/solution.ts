const parseInput = (rawInput: string) => rawInput.trim();

export const part1 = (rawInput: string) => {
  const parsedInput = parseInput(rawInput)
    .split("\n")
    .map((el) => Number(el));
  const map: Record<string, number> = {};

  for (let input of parsedInput) {
    map[input] ? (map[input] = map[input] += 1) : (map[input] = 1);
  }

  const freq = Object.keys(map)
    .sort((a, b) => map[b] - map[a])
    .slice(0, 3);

  return freq.reduce((a, c) => {
    return Number(a) * Number(c);
  }, 1);
};

export const part2 = (rawInput: string) => {
  const parsedInput = parseInput(rawInput)
    .split("\n")
    .map((el) => Number(el));
  const map: Record<string, number> = {};

  for (let input of parsedInput) {
    map[input] ? (map[input] = map[input] += 1) : (map[input] = 1);
  }

  const freq = Object.keys(map)
    .sort((a, b) => map[b] - map[a])
    .slice(-3);

  return freq.reduce((a, c) => {
    return Number(a) * Number(c);
  }, 1);
};
