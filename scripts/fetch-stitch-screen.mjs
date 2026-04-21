/**
 * Fetches Stitch-hosted download URLs for a screen (HTML + screenshot) via @google/stitch-sdk,
 * then downloads them with curl -L.
 *
 * Requires: STITCH_API_KEY in the environment (see https://github.com/google-labs-code/stitch-sdk)
 *
 * Usage:
 *   PowerShell:  $env:STITCH_API_KEY="your-key"; npm run stitch:pull
 *
 * Optional env:
 *   STITCH_PROJECT_ID   (default: 10354972170770421545)
 *   STITCH_SCREEN_ID    (default: e178bd5851b745d48d576169e39f29ec)
 *   STITCH_OUT_DIR      (default: ./stitch-export)
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const PROJECT_ID = process.env.STITCH_PROJECT_ID ?? "10354972170770421545";
const SCREEN_ID = process.env.STITCH_SCREEN_ID ?? "e178bd5851b745d48d576169e39f29ec";
const OUT_DIR = process.env.STITCH_OUT_DIR ?? join(root, "stitch-export", PROJECT_ID, SCREEN_ID);

function curlDownload(url, destPath) {
  const curl = process.platform === "win32" ? "curl.exe" : "curl";
  mkdirSync(dirname(destPath), { recursive: true });
  const res = spawnSync(curl, ["-fL", "--retry", "3", "--retry-delay", "1", "-o", destPath, url], {
    stdio: "inherit",
  });
  if (res.error) throw res.error;
  if (res.status !== 0) {
    throw new Error(`curl exited with code ${res.status} for ${url}`);
  }
}

async function main() {
  if (!process.env.STITCH_API_KEY?.trim()) {
    console.error(
      [
        "Missing STITCH_API_KEY.",
        "",
        "Create a Stitch API key, then:",
        '  PowerShell:  $env:STITCH_API_KEY="your-key"',
        "  cmd.exe:     set STITCH_API_KEY=your-key",
        "",
        "Then run: npm run stitch:pull",
        "",
        "Docs: https://github.com/google-labs-code/stitch-sdk#configuration",
      ].join("\n"),
    );
    process.exit(1);
  }

  const { stitch } = await import("@google/stitch-sdk");

  mkdirSync(OUT_DIR, { recursive: true });

  console.log(`Project: ${PROJECT_ID}`);
  console.log(`Screen:  ${SCREEN_ID}`);
  console.log("Resolving hosted URLs via Stitch API…");

  const project = stitch.project(PROJECT_ID);
  const screen = await project.getScreen(SCREEN_ID);

  const htmlUrl = await screen.getHtml();
  const imageUrl = await screen.getImage();

  console.log("\nHosted URLs (short-lived signed URLs):");
  console.log("  HTML:  ", htmlUrl);
  console.log("  Image: ", imageUrl);

  const htmlPath = join(OUT_DIR, "landing.html");
  const imagePath = join(OUT_DIR, "landing-screenshot.png");

  console.log("\nDownloading with curl -L…");
  curlDownload(htmlUrl, htmlPath);
  curlDownload(imageUrl, imagePath);

  const meta = {
    projectId: PROJECT_ID,
    screenId: SCREEN_ID,
    fetchedAt: new Date().toISOString(),
    htmlUrl,
    imageUrl,
    files: { html: htmlPath, image: imagePath },
  };
  writeFileSync(join(OUT_DIR, "manifest.json"), JSON.stringify(meta, null, 2), "utf8");

  console.log("\nSaved:");
  console.log(" ", htmlPath);
  console.log(" ", imagePath);
  console.log(" ", join(OUT_DIR, "manifest.json"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
