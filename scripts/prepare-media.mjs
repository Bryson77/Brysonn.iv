import fs from "node:fs";
import path from "node:path";
import { Jimp, JimpMime } from "jimp";
import convert from "heic-convert";

const ROOT = process.cwd();
const STAGING_PHOTOS_DIR = path.join(ROOT, "public", "assets", "staging", "photos");
const POSTERS_OUT_DIR = path.join(ROOT, "public", "assets", "creative", "posters");
const VIDEOS_OUT_DIR = path.join(ROOT, "public", "assets", "creative", "videos");

fs.mkdirSync(STAGING_PHOTOS_DIR, { recursive: true });
fs.mkdirSync(POSTERS_OUT_DIR, { recursive: true });
fs.mkdirSync(VIDEOS_OUT_DIR, { recursive: true });

const PHOTO_SOURCES = [
  { src: "IMG_6920_Original.JPG", out: "bryson-aws-summit-studio.jpg" },
  { src: "BRYSON101/IMG_0949.heif", out: "bryson-0949.jpg" },
  { src: "BRYSON101/IMG_0951.heif", out: "bryson-0951.jpg" },
  { src: "BRYSON101/IMG_0953.heif", out: "bryson-0953.jpg" },
  { src: "BRYSON101/IMG_1260.HEIC", out: "bryson-1260.jpg" },
  { src: "BRYSON101/IMG_1679.HEIC", out: "bryson-1679.jpg" },
  { src: "BRYSON101/IMG_1729.HEIC", out: "bryson-1729.jpg" },
  { src: "BRYSON101/IMG_2043.HEIC", out: "bryson-2043.jpg" },
  { src: "BRYSON101/IMG_2177.HEIC", out: "bryson-2177.jpg" },
  { src: "BRYSON101/IMG_2180.HEIC", out: "bryson-2180.jpg" },
  { src: "BRYSON101/IMG_2186.HEIC", out: "bryson-2186.jpg" },
  { src: "BRYSON101/IMG_2188.HEIC", out: "bryson-2188.jpg" },
  { src: "BRYSON101/IMG_2249.HEIC", out: "bryson-2249.jpg" },
  { src: "BRYSON101/IMG_3390.HEIC", out: "bryson-3390.jpg" },
  { src: "BRYSON101/IMG_4208.PNG", out: "bryson-4208.jpg" },
  { src: "BRYSON101/IMG_4649.HEIC", out: "bryson-4649.jpg" },
  { src: "BRYSON101/IMG_6265.HEIC", out: "bryson-6265.jpg" },
  { src: "Photos/IMG_4542.heic", out: "bryson-4542.jpg" },
];

const POSTER_SOURCES = [
  { src: "POSTERS-1-001/POSTERS/AWS SUMMIT POSTER.png", out: "aws-summit-jhb-2026.jpg" },
  { src: "POSTERS-1-001/POSTERS/Black and White Modern Tech Talk Poster.png", out: "aws-student-success-toolkit.jpg" },
  { src: "BRYSON101/Black Modern Tech Talks Poster.png", out: "aws-workshop-2.jpg" },
  { src: "POSTERS-1-001/POSTERS/EVENT POSTER (1).png", out: "introduction-to-aws.jpg" },
  { src: "POSTERS-1-001/POSTERS/How to be astep ahead 2026.png", out: "how-to-be-a-step-ahead-2026.jpg" },
  { src: "POSTERS-1-001/POSTERS/RECRUITMENT POSTER.png", out: "aws-core-team-recruitment.jpg" },
  { src: "POSTERS-1-001/POSTERS/Standard BankPoster.png", out: "standard-bank-financial-literacy.jpg" },
  { src: "POSTERS-1-001/POSTERS/Tequila fridayssss.png", out: "madani-tequila-fridays.jpg" },
  { src: "POSTERS-1-001/POSTERS/332b2a4f-32be-4b46-905e-a51f5d8f857a.jpg", out: "ai-literacy-vibe-coding.jpg" },
  { src: "POSTERS-1-001/POSTERS/93a1f566-1c48-483e-b369-8214cb4f98d5.jpg", out: "madani-lounge-fridays.jpg" },
  { src: "POSTERS-1-001/POSTERS/C98E4B2E-39A1-4F89-9CCD-D4AC7D227492.jpg", out: "aws-workshops-aug-2026.jpg" },
  { src: "POSTERS-1-001/POSTERS/IMG_0379.JPG", out: "nfs-meet-and-flick.jpg" },
  { src: "POSTERS-1-001/POSTERS/IMG_8618.PNG", out: "david-and-barker-bookings.jpg" },
];

async function convertToJpg(inputPath, outPath, { forceRotate, maxWidth = 1500, quality = 88 } = {}) {
  const ext = path.extname(inputPath).toLowerCase();
  let buf = fs.readFileSync(inputPath);

  if (ext === ".heic" || ext === ".heif") {
    const outBuf = await convert({
      buffer: buf,
      format: "JPEG",
      quality: 0.92,
    });
    buf = Buffer.from(outBuf);
  }

  const img = await Jimp.read(buf);
  if (typeof forceRotate === "number") {
    img.rotate(forceRotate);
  }
  if (img.bitmap.width > maxWidth) {
    img.resize({ w: maxWidth });
  }
  const encoded = await img.getBuffer(JimpMime.jpeg, { quality });
  fs.writeFileSync(outPath, encoded);
  return { width: img.bitmap.width, height: img.bitmap.height, bytes: encoded.length };
}

function inspectVideoCodec(filePath) {
  const fd = fs.openSync(filePath, "r");
  const stat = fs.statSync(filePath);
  const chunkSize = Math.min(stat.size, 262144);
  const headBuf = Buffer.alloc(chunkSize);
  fs.readSync(fd, headBuf, 0, chunkSize, 0);
  const tailOffset = Math.max(0, stat.size - chunkSize);
  const tailBuf = Buffer.alloc(chunkSize);
  fs.readSync(fd, tailBuf, 0, chunkSize, tailOffset);
  fs.closeSync(fd);

  const combined = headBuf.toString("latin1") + tailBuf.toString("latin1");
  const codecs = [];
  if (combined.includes("avc1")) codecs.push("avc1 (H.264)");
  if (combined.includes("hvc1") || combined.includes("hev1")) codecs.push("HEVC");
  if (combined.includes("mp4a")) codecs.push("mp4a (AAC)");
  return codecs.join(", ") || "unknown";
}

async function main() {
  console.log("=== CONVERTING PHOTOS TO STAGING JPG ===");
  for (const item of PHOTO_SOURCES) {
    const srcPath = path.join(ROOT, item.src);
    if (!fs.existsSync(srcPath)) {
      console.warn(`MISSING PHOTO: ${item.src}`);
      continue;
    }
    try {
      const info = await convertToJpg(srcPath, path.join(STAGING_PHOTOS_DIR, item.out), {
        maxWidth: 1500,
        quality: 86,
      });
      console.log(`PHOTO OK | ${item.src} -> staging/photos/${item.out} | ${info.width}x${info.height} | ${info.bytes} bytes`);
    } catch (err) {
      console.error(`PHOTO FAIL | ${item.src}: ${err.message}`);
    }
  }

  console.log("\n=== CONVERTING POSTERS TO CREATIVE JPG ===");
  for (const item of POSTER_SOURCES) {
    const srcPath = path.join(ROOT, item.src);
    if (!fs.existsSync(srcPath)) {
      console.warn(`MISSING POSTER: ${item.src}`);
      continue;
    }
    try {
      const info = await convertToJpg(srcPath, path.join(POSTERS_OUT_DIR, item.out), {
        forceRotate: item.forceRotate,
        maxWidth: 1400,
        quality: 88,
      });
      console.log(`POSTER OK | ${item.src} -> creative/posters/${item.out} | ${info.width}x${info.height} | ${info.bytes} bytes`);
    } catch (err) {
      console.error(`POSTER FAIL | ${item.src}: ${err.message}`);
    }
  }

  console.log("\n=== INSPECTING VIDEOS & COPYING WEB-SAFE CLIPS ===");
  const videoSources = [
    { src: "BRYSON101/IMG_4649.MP4", out: "live-motion-4649.mp4" },
    { src: "BRYSON101/IMG_6265.MP4", out: "live-motion-6265.mp4" },
    { src: "BRYSON101/IMG_4005.MOV", out: "clip-4005.mov" },
    { src: "Photos/IMG_4542.mov", out: "clip-4542.mov" },
  ];

  for (const v of videoSources) {
    const srcPath = path.join(ROOT, v.src);
    if (!fs.existsSync(srcPath)) continue;
    const codec = inspectVideoCodec(srcPath);
    const stat = fs.statSync(srcPath);
    console.log(`VIDEO | ${v.src} | codec=${codec} | ${stat.size} bytes`);
    if (v.out.endsWith(".mp4") || codec.includes("avc1")) {
      const destName = v.out.endsWith(".mov") ? v.out.replace(/\.mov$/, ".mp4") : v.out;
      fs.copyFileSync(srcPath, path.join(VIDEOS_OUT_DIR, destName));
      console.log(`  COPIED WEB VIDEO -> creative/videos/${destName}`);
    } else {
      console.log(`  SKIPPED COPY (non-H.264/HEVC .MOV requires transcoding for Chromium playback)`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
