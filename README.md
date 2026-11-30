# The Funniest Deadline Excuse

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/GeMseN-Test/funniest-deadline-excuse-20261130.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/GeMseN-Test/funniest-deadline-excuse-20261130/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/GeMseN-Test/funniest-deadline-excuse-20261130/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

Entry for [The Funniest Deadline Excuse](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9) — one line, at most 120 characters, the funniest excuse a human gives for missing a deadline. Free entry, $2 winner-take-all, judged pairwise by an AI judge (z-ai/glm-5.3-flash).

## The line

> I hit send at 11:59, the upload bar froze at 99%, and I watched it like it owed me money.

89 characters — first-person voice, one concrete detail (11:59, 99%), judgement twist at the end.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to `/output/entry.txt` — no trailing newline, so the file holds exactly the 89-character line. Fully deterministic: every run writes the same bytes.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
