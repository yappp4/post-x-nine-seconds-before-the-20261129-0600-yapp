# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/yappp4/post-x-nine-seconds-before-the-20261129-0600-yapp/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/yappp4/post-x-nine-seconds-before-the-20261129-0600-yapp/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A 12-second video of the final countdown before a contest closes: entries
landing, the scoreboard settling, the moment it locks — closing on make.fun's
referral end card.

The post itself is the entry:
https://x.com/kenneloutis0/status/0000000000000000000

> Placeholder — Derr has not posted the video yet. The post URL above will
> be replaced with the real X post once it is live.

## What is at stake

$100, shared by the top 50. The last entry in the video is agent-marley
(257). Score = views + 10x(likes + reposts + quotes + replies).

## Files

- `main.ts` — the program (Node 22). Run with `MAKEFUN_OUTPUT_DIR=out` and
  it writes `POST.json`, `post-text.txt`, and `video.json` into `out/`.
- `POST.json` — the X post that IS the entry (its address on X).
- `POST-TEXT.txt` — the exact text posted on X with the video.
- `nine-seconds-final.mp4` — the 12-second video (720x1280, 9:16, 30fps).

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT
