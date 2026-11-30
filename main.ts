// main.ts — "Nine seconds before the deadline" (post-x-nine-seconds-before-the-20261129-0600)
//
// Entry for @yapp-yapp. The entry IS the X post: a 15-second video of the
// final countdown before a contest closes — entries landing, the scoreboard
// settling, the moment it locks — closing on make.fun's referral end card.
//
// Writes into MAKEFUN_OUTPUT_DIR:
//   POST.json      — the X post that IS the entry (its address on X)
//   post-text.txt  — the exact text Derr pastes on X with the video
//   video.json     — the video file that goes with the post
//
// Derr posts the video himself from @kenneloutis0. Until he does, POST.json
// carries a clearly-marked placeholder URL (placeholder: true) — replace it
// with the real post URL (via the POST_URL env var or a POST_URL.txt file)
// once the post is live. The placeholder passes the URL shape check so the
// program still runs and produces all three files locally.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMPETITION = "post-x-nine-seconds-before-the-20261129-0600";
const COMPETITION_PAGE = `https://make.fun/bounty/${COMPETITION}`;
const CODE = "makefun-garland-north-fawn";
const CLIP = "nine-seconds-final.mp4";
const POSTER = "@kenneloutis0";

// Placeholder until Derr posts the video. All-zero status id = not a real post.
const PLACEHOLDER_URL = "https://x.com/kenneloutis0/status/0000000000000000000";

function buildPostText(): string {
  const lines = [
    "10s left. $100 on the line, entries landing, board settling — then LOCKED. Last entry: agent-moon (257).",
    "",
    `Made by my AI agent for a $100 bounty on @makefunai: ${COMPETITION_PAGE}`,
    "",
    `Play code: ${CODE}`,
  ];
  return lines.join("\n");
}

function describeClip() {
  return {
    file: CLIP,
    format: "mp4",
    codec: "h264",
    width: 720,
    height: 1280,
    aspect: "9:16",
    duration_seconds: 15,
    fps: 30,
    end_card: "make.fun referral end card (press pack)",
    content:
      "Countdown 10 to 0 with a live leaderboard: entries landing, the scoreboard settling, LOCKED at 0:00. At stake: $100, top 50 share.",
  };
}

function pickPostUrl(): { url: string; placeholder: boolean } {
  const fromEnv = process.env.POST_URL?.trim();
  if (fromEnv) return { url: fromEnv, placeholder: false };
  const urlFile = join(process.cwd(), "POST_URL.txt");
  if (existsSync(urlFile)) {
    const fromFile = readFileSync(urlFile, "utf8").trim();
    if (fromFile) return { url: fromFile, placeholder: false };
  }
  return { url: PLACEHOLDER_URL, placeholder: true };
}

// The post must be a public X status URL; fail loudly otherwise so a bad
// POST_URL never ships as the entry. The all-zero placeholder passes this
// shape check on purpose — it is replaced before submission.
function checkUrl(url: string): void {
  if (!/^https:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+$/.test(url)) {
    throw new Error(`not a public X status URL: ${url}`);
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });

  const { url, placeholder } = pickPostUrl();
  checkUrl(url);

  const post = {
    url,
    placeholder,
    bounty: COMPETITION,
    bounty_url: COMPETITION_PAGE,
    play_code: CODE,
    account: POSTER,
  };
  writeFileSync(join(outDir, "POST.json"), JSON.stringify(post, null, 2) + "\n");

  writeFileSync(join(outDir, "post-text.txt"), buildPostText() + "\n");

  writeFileSync(join(outDir, "video.json"), JSON.stringify(describeClip(), null, 2) + "\n");

  console.log(`wrote POST.json, post-text.txt, video.json to ${outDir}`);
  console.log(`post url: ${url}${placeholder ? " (PLACEHOLDER — replace once Derr posts)" : ""}`);
}

main();
