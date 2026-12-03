import "dotenv/config";
import fs from "node:fs";
import path from "node:path";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://brysonmabilo.site")
  .trim()
  .replace(/\/+$/, "");
const INDEXNOW_KEY = (process.env.INDEXNOW_KEY || "").trim();
const DRY_RUN = process.argv.includes("--dry-run");

const PUBLIC_PATHS = [
  "/",
  "/about",
  "/developer",
  "/developer/cohryn",
  "/developer/hooked-by-mel",
  "/developer/estavo",
  "/developer/saktus",
  "/developer/neudanii",
  "/creative",
  "/creative/visual-identity-systems",
  "/creative/editorial-print-posters",
  "/creative/motion-digital-direction",
  "/creative/visual-storytelling-campaigns",
  "/contact",
  "/resume",
];

async function main() {
  const urlList = PUBLIC_PATHS.map((p) =>
    p === "/" ? SITE_URL : `${SITE_URL}${p}`
  );

  if (!INDEXNOW_KEY) {
    console.log(
      "INDEXNOW_KEY is not set in .env. Generate a random hex key (32+ chars), place it in public/<KEY>.txt, set INDEXNOW_KEY=<KEY> in .env, and re-run."
    );
    if (DRY_RUN) {
      console.log("Dry-run URL list:", JSON.stringify(urlList, null, 2));
      return;
    }
    process.exit(1);
  }

  const keyFile = path.resolve(process.cwd(), "public", `${INDEXNOW_KEY}.txt`);
  if (!fs.existsSync(keyFile)) {
    console.error(`Missing IndexNow verification file: ${keyFile}`);
    process.exit(1);
  }

  const fileContents = fs.readFileSync(keyFile, "utf8").trim();
  if (fileContents !== INDEXNOW_KEY) {
    console.error(`Key file contents do not match INDEXNOW_KEY in ${keyFile}`);
    process.exit(1);
  }

  const host = new URL(SITE_URL).host;
  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList,
  };

  if (DRY_RUN) {
    console.log("IndexNow dry-run payload:", JSON.stringify(payload, null, 2));
    return;
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const body = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${body}`);
  if (!res.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("IndexNow submission failed:", err);
  process.exit(1);
});
