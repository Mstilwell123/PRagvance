import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { printTaggedLinks, taggedInboundLink, VIDEOS, type VideoRecord } from "../src/lib/videos.ts";

const sample: VideoRecord = {
  id: "vid_demo-reel",
  title: "Demo reel",
  platform: "youtube",
  url: "https://example.com/watch",
  postedAt: "2026-01-01",
};

test("tagged inbound link uses platform, video medium, and the vid", () => {
  assert.equal(
    taggedInboundLink(sample),
    "https://pragvance.ai/?utm_source=youtube&utm_medium=video&utm_content=vid_demo-reel",
  );
  assert.equal(
    taggedInboundLink({ ...sample, platform: "TikTok" }, "https://pragvance.ai/pricing"),
    "https://pragvance.ai/pricing?utm_source=tiktok&utm_medium=video&utm_content=vid_demo-reel",
  );
  assert.equal(printTaggedLinks([sample]).startsWith("vid_demo-reel\t"), true);
  assert.throws(() => taggedInboundLink({ ...sample, id: "VID_BAD" }), /invalid video id/);
});

test("every on-site video embed is in the registry", () => {
  const embed = /<iframe\b|<video\b|youtube\.com|youtu\.be|player\.vimeo\.com|loom\.com\/share|wistia\.net|fast\.wistia\.com|instagram\.com\/reel/i;
  const vidAttr = /data-pv-vid="(vid_[a-z0-9-]{1,64})"/g;
  const vidProp = /\bvid="(vid_[a-z0-9-]{1,64})"/g;
  const ids = new Set(VIDEOS.map((video) => video.id));
  const hits: { file: string; vids: string[]; text: string }[] = [];
  const callSiteVids: string[] = [];

  function walk(dir: string) {
    for (const name of readdirSync(dir)) {
      if (name === "node_modules" || name === ".next" || name === "assets") continue;
      const path = join(dir, name);
      if (statSync(path).isDirectory()) {
        walk(path);
        continue;
      }
      if (!/\.(tsx|jsx)$/.test(name)) continue;
      const text = readFileSync(path, "utf8");
      if (text.includes("IsolatedYouTubeEmbed")) {
        callSiteVids.push(...[...text.matchAll(vidProp)].map((match) => match[1] ?? ""));
      }
      if (!embed.test(text)) continue;
      hits.push({
        file: path,
        vids: [...text.matchAll(vidAttr)].map((match) => match[1] ?? ""),
        text,
      });
    }
  }

  walk(join(process.cwd(), "src"));
  for (const hit of hits) {
    const vids =
      hit.vids.length > 0
        ? hit.vids
        : hit.file.endsWith("IsolatedYouTubeEmbed.tsx") && /data-pv-vid=\{vid\}/.test(hit.text)
          ? callSiteVids
          : [];
    assert.ok(vids.length > 0, `${hit.file} has a video embed without data-pv-vid`);
    for (const vid of vids) assert.ok(ids.has(vid), `${vid} in ${hit.file} is missing from the registry`);
  }
});
