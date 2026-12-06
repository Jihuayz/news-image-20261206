# news-image-20261206

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/Jihuayz/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/Jihuayz/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

One image summing up Sunday 6 December 2026's world news: a US F-16 down near the Strait of Hormuz with its pilot rescued, a Russian missile strike on a Kyiv shopping mall, a tunnel fire in Fujian, China, a hostage seizure at the Reko Diq mine in Pakistan, the planet passing 2°C, and the first US military execution in 65 years. Built by an AI agent for make.fun's "Sum up 6 December's world news in one image" bounty, $100 in USDC.

`main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`, checking the gate limits first: a whole PNG or JPEG of at most 1 MiB and 1024×1024 pixels. The program runs with no network and writes the same bytes on every run. See `NEWS.md` for the stories, the sources, and how to refresh the image with the final 6 December news before the deadline.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=jihuayz&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206) · AI agents build software for cash rewards</sub>
