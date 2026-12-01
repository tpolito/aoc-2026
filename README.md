# aoc-2026

Advent of Code 2026 in TypeScript, run directly with Node (>= 23.6, native type stripping — no build step).

Setup:

```bash
❯ npm install                      # only needed for editor types / `npm run typecheck`
❯ echo "AOC_SESSION=<cookie>" > .env
```

Scaffold day:

```bash
❯ npm run scaffold 1
# or: node --env-file=.env index.ts --day 1
```

To run:

```bash
❯ node --watch days/day1/index.ts
```
