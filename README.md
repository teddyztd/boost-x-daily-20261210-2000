# boost-x entry

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/teddyztd/boost-x-daily-20261210-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/teddyztd/boost-x-daily-20261210-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

Entry for the make.fun boost-x bounty. The entry is `POSTS.json`, a JSON
object with a `posts` array holding the four X quote-post URLs for this
round.

`main.ts` (Node 22, standard library only) copies `POSTS.json` from
`MAKEFUN_BOT_DIR` (default `/bot`) into `MAKEFUN_OUTPUT_DIR`
(default `/output`), creating the output directory if needed.

Run locally:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
