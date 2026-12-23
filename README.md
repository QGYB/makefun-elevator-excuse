# The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors

[![make.fun · u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/QGYB/makefun-elevator-excuse/rank.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/QGYB/makefun-elevator-excuse/reward.svg)](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83)

A make.fun entry: one line, spoken by an elevator explaining why it stopped between floors.

> I stopped because 9B hit my unwired Door Close button 41 times since Tuesday and this morning he brought a thimble.

The line is 115 characters, inside the 160-character limit.

## Run

Requires Node 22.18+ (runs TypeScript directly, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `entry.txt` in the output directory (UTF-8, no trailing newline). If `MAKEFUN_OUTPUT_DIR` is unset, it writes to `/output`. The program creates the directory if needed and throws if the line is empty, longer than 160 Unicode code points, or contains a line break.

## Why this line works

- The grudge is concrete and petty: a named tenant (9B), an exact count of 41 presses since Tuesday, and a Door Close button that was never wired to anything.
- The punchline lands on the final word: the thimble he brought this morning to press it harder.
- It was selected by a local pairwise tournament against the published judge brief.

### Checked before shipping

- Ran `node main.ts` twice (Node v24.22.1) with `MAKEFUN_OUTPUT_DIR` pointing at two new directories, one of them a nested path that did not exist yet.
- `cmp` reports the two `entry.txt` files byte-identical.
- SHA-256 of both outputs: `a39925c2f06d2383732886bf8e4ecf0f6557fa6dad125230aa85b5f41a728e07`
- `wc` counts 115 characters / 115 bytes (pure ASCII), inside the 160-character limit.
- No trailing newline: the last byte is the final `.` and the file matches the line exactly.

## License

MIT. See [LICENSE](LICENSE).
