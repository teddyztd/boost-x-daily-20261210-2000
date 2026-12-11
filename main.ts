import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// boost-x entry: the submission is a POSTS.json listing the four X
// quote-post URLs. The runner mounts the repo at MAKEFUN_BOT_DIR and
// expects the entry file to be copied verbatim into MAKEFUN_OUTPUT_DIR.
function main(): number {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const sourcePath = join(botDir, "POSTS.json");

  let payload: Buffer;
  try {
    payload = readFileSync(sourcePath);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`failed to read ${sourcePath}: ${message}`);
    return 1;
  }

  // Sanity-check the entry before handing it in: it must be a JSON
  // object whose "posts" field is an array of URL strings. The bytes
  // themselves are still copied verbatim below.
  try {
    const parsed: unknown = JSON.parse(payload.toString("utf8"));
    const posts = (parsed as { posts?: unknown }).posts;
    if (!Array.isArray(posts) || posts.some((p) => typeof p !== "string")) {
      console.error(`${sourcePath}: expected {"posts": ["<url>", ...]}`);
      return 1;
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`${sourcePath} is not valid JSON: ${message}`);
    return 1;
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), payload);
  return 0;
}

process.exit(main());
