import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

const ACCOUNT_ID = (process.env.R2_ACCOUNT_ID || process.env.BRYSON_CLOUDFLARE_ACCOUNT_ID || "").trim();
const ENDPOINT = (
  process.env.R2_ENDPOINT ||
  (ACCOUNT_ID ? `https://${ACCOUNT_ID}.r2.cloudflarestorage.com` : "")
).trim();
const BUCKET = (process.env.R2_BUCKET_NAME || "bryson-images").trim();
const ACCESS_KEY_ID = (process.env.R2_ACCESS_KEY_ID || process.env.access || "").trim();
const SECRET_ACCESS_KEY = (process.env.R2_SECRET_ACCESS_KEY || process.env.secret || "").trim();
const CF_TOKEN = (process.env.BRYSON_CLOUDFLARE_API_TOKEN || "").trim();

const ASSETS_DIR = path.resolve(process.cwd(), "public", "assets");
const RESUME_PDF = path.resolve(process.cwd(), "public", "resume", "Bryson-Mabilo-Resume.pdf");

const MIME_MAP = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".mov": "video/quicktime",
  ".pdf": "application/pdf",
};

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

async function uploadViaCloudflareApi(files) {
  let uploaded = 0;
  for (const { key, filePath, contentType, size } of files) {
    const encodedKey = key.split("/").map(encodeURIComponent).join("/");
    const url = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/r2/buckets/${BUCKET}/objects/${encodedKey}`;
    const body = fs.readFileSync(filePath);
    const res = await fetch(url, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${CF_TOKEN}`,
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
      body,
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`CF R2 REST PUT ${key} failed (${res.status}): ${txt}`);
    }
    uploaded++;
    console.log(`  [cf-api upload] ${key} (${contentType}, ${size} bytes)`);
  }
  console.log(`Done via Cloudflare R2 API. Uploaded: ${uploaded} objects to "${BUCKET}".`);
}

async function uploadViaS3(files) {
  const s3 = new S3Client({
    region: "auto",
    endpoint: ENDPOINT,
    credentials: {
      accessKeyId: ACCESS_KEY_ID,
      secretAccessKey: SECRET_ACCESS_KEY,
    },
  });

  let uploaded = 0;
  let skipped = 0;

  for (const { key, filePath, contentType, size } of files) {
    try {
      const head = await s3.send(new HeadObjectCommand({ Bucket: BUCKET, Key: key }));
      if (head.ContentLength === size && head.ContentType === contentType) {
        skipped++;
        console.log(`  [s3 skip]   ${key} (${size} bytes)`);
        continue;
      }
    } catch {
      // Not uploaded yet
    }

    const body = fs.readFileSync(filePath);
    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: key,
        Body: body,
        ContentType: contentType,
        CacheControl: "public, max-age=31536000, immutable",
      })
    );
    uploaded++;
    console.log(`  [s3 upload] ${key} (${contentType}, ${size} bytes)`);
  }

  console.log(`Done via S3. Uploaded: ${uploaded}, Skipped: ${skipped}, Total: ${files.length}.`);
}

async function ensureManagedDomain() {
  if (!CF_TOKEN || !ACCOUNT_ID) return null;
  const base = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/r2/buckets/${BUCKET}/domains/managed`;
  const getRes = await fetch(base, {
    headers: { Authorization: `Bearer ${CF_TOKEN}` },
  });
  if (!getRes.ok) return null;
  const info = await getRes.json();
  const domain = info?.result?.domain || null;
  if (!domain) return null;

  if (!info.result.enabled) {
    console.log(`Enabling R2 managed public domain ${domain}...`);
    const putRes = await fetch(base, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${CF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ enabled: true }),
    });
    const putJson = await putRes.json();
    console.log("R2 managed domain PUT status:", putRes.status, JSON.stringify(putJson));
    if (!putRes.ok || !putJson?.success) return null;
  }

  return `https://${domain}`;
}

async function run() {
  if (!fs.existsSync(ASSETS_DIR)) {
    console.error(`Directory not found: ${ASSETS_DIR}`);
    process.exit(1);
  }

  const filePaths = walkFiles(ASSETS_DIR);
  if (fs.existsSync(RESUME_PDF)) {
    filePaths.push(RESUME_PDF);
  }

  const files = filePaths.map((filePath) => {
    const key = path.relative(path.resolve(process.cwd(), "public"), filePath).replace(/\\/g, "/");
    const ext = path.extname(filePath).toLowerCase();
    return {
      key,
      filePath,
      contentType: MIME_MAP[ext] || "application/octet-stream",
      size: fs.statSync(filePath).size,
    };
  });

  console.log(`Preparing ${files.length} files from public/ for R2 bucket "${BUCKET}"...`);

  const hasValidS3Lengths = ACCESS_KEY_ID.length === 32 && SECRET_ACCESS_KEY.length === 64 && Boolean(ENDPOINT);
  if (hasValidS3Lengths) {
    await uploadViaS3(files);
  } else if (CF_TOKEN && ACCOUNT_ID) {
    console.log(
      `S3 Access Key ID must be 32 chars (got ${ACCESS_KEY_ID.length}); using BRYSON_CLOUDFLARE_API_TOKEN via Cloudflare R2 REST API...`
    );
    await uploadViaCloudflareApi(files);
  } else {
    console.error("Neither valid S3 credentials (32-char Access Key ID + 64-char Secret) nor BRYSON_CLOUDFLARE_API_TOKEN were available.");
    process.exit(1);
  }

  const publicUrl = await ensureManagedDomain();
  if (publicUrl) {
    console.log(`R2 PUBLIC URL: ${publicUrl}`);
  }
}

run().catch((err) => {
  console.error("R2 upload failed:", err.message || err);
  process.exit(1);
});
