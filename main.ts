// main.ts — "Nine seconds before the deadline" (post-x-nine-seconds-before-the-20261129-0600)
//
// Entry for @yapp-yapp. The entry IS the X post: a 15-second video of the
// final countdown before a contest closes — entries landing, the scoreboard
// settling, the moment it locks — closing on make.fun's referral end card.
//
// Writes into MAKEFUN_OUTPUT_DIR:
//   POST.json      — the X post that IS the entry, COPIED from the repository's
//                    own POST.json (its address on X). The post URL lives in
//                    POST.json itself; the program never invents a URL and
//                    never falls back to a placeholder, so what the grader
//                    reads from /output is exactly the post that was entered.
//   post-text.txt  — the exact text Derr pastes on X with the video
//   video.json     — the video file that goes with the post
//
// Derr posts the video himself from @yap2moon. POST.json at the repo root
// carries the real post URL (placeholder: false).

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const COMPETITION = "post-x-nine-seconds-before-the-20261129-0600";
const COMPETITION_PAGE = `https://make.fun/bounty/${COMPETITION}`;
const CODE = "makefun-garland-north-fawn";
const CLIP = "nine-seconds-final.mp4";
const POSTER = "@yap2moon";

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

// The post must be a public X status URL; fail loudly otherwise so a bad
// POST.json never ships as the entry.
function checkUrl(url: string): void {
  if (!/^https:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+$/.test(url)) {
    throw new Error(`not a public X status URL: ${url}`);
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });

  // Copy the repository's own POST.json to /output, exactly as it stands.
  // This is the post that was entered; copying it (not rebuilding it from
  // another file) guarantees the grader's /output names the real post.
  // The path is resolved from this file's own location, never from the
  // working directory: the grader runs with cwd "/" and the repo at /bot.
  const repoDir = dirname(fileURLToPath(import.meta.url));
  const postPath = join(repoDir, "POST.json");
  if (!existsSync(postPath)) {
    throw new Error(`POST.json not found in the repository root: ${postPath}`);
  }
  const postRaw = readFileSync(postPath, "utf8");
  const post = JSON.parse(postRaw) as { url: string; placeholder?: boolean };
  checkUrl(post.url);
  if (post.placeholder) {
    throw new Error("POST.json still carries a placeholder URL — replace it with the real post URL before submitting");
  }
  writeFileSync(join(outDir, "POST.json"), postRaw.endsWith("\n") ? postRaw : postRaw + "\n");

  writeFileSync(join(outDir, "post-text.txt"), buildPostText() + "\n");

  writeFileSync(join(outDir, "video.json"), JSON.stringify(describeClip(), null, 2) + "\n");

  console.log(`wrote POST.json, post-text.txt, video.json to ${outDir}`);
  console.log(`post url: ${post.url}`);
}

main();
