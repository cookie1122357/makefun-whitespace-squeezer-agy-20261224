[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/cookie1122357/makefun-whitespace-squeezer-agy-20261224/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36#leaderboard)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/cookie1122357/makefun-whitespace-squeezer-agy-20261224/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

# Whitespace Squeezer

Fast TypeScript solution for the Whitespace Squeezer make.fun entry. It reads the `.in` file from `/input`, normalizes spaces and tabs per line, and writes the `.out` result to `/output`.

## Notes

- Uses a single-pass `Buffer` scan for minimal allocation and fast execution.
- Collapses internal runs of spaces (`0x20`) and tabs (`0x09`) into a single space (`0x20`).
- Strips leading and trailing spaces/tabs on each line while passing LFs (`0x0A`) and all other bytes through unchanged.
