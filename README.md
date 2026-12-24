[![Whitespace Squeezer](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/cookie1122357/makefun-whitespace-squeezer-agy-20261224/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/cookie1122357/makefun-whitespace-squeezer-agy-20261224/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

# Whitespace Squeezer

Fast Node 22 whitespace normalizer for the make.fun Whitespace Squeezer competition.

The entry reads the `.in` file from `/input`, collapses runs of spaces and tabs within each line to a single space while stripping leading and trailing whitespace on each line, and writes the result to `/output/<id>.out`.

## Notes

- Processes raw bytes in a single pass using `Buffer.allocUnsafe` and `subarray` to avoid string decoding/encoding overhead.
- Preserves LF (`0x0a`) and all non-space/non-tab bytes verbatim.
