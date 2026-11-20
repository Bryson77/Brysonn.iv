import fs from "node:fs";
import path from "node:path";
import { Jimp, JimpMime } from "jimp";

const ROOT = process.cwd();
const STAGING_DIR = path.join(ROOT, "public", "assets", "staging", "photos");
const PORTRAITS_DIR = path.join(ROOT, "public", "assets", "portraits");
const CREATIVE_PHOTO_DIR = path.join(ROOT, "public", "assets", "creative", "photography");
const POSTERS_DIR = path.join(ROOT, "public", "assets", "creative", "posters");
const VIDEOS_DIR = path.join(ROOT, "public", "assets", "creative", "videos");

fs.mkdirSync(PORTRAITS_DIR, { recursive: true });
fs.mkdirSync(CREATIVE_PHOTO_DIR, { recursive: true });

async function main() {
  // 1. Fix upright orientation on NFS Meet & Flick poster (IMG_0379.JPG)
  const nfsRaw = await Jimp.read(path.join(ROOT, "POSTERS-1-001", "POSTERS", "IMG_0379.JPG"));
  nfsRaw.rotate(90);
  if (nfsRaw.bitmap.width > 1400) {
    nfsRaw.resize({ w: 1400 });
  }
  const nfsOut = path.join(POSTERS_DIR, "nfs-meet-and-flick.jpg");
  fs.writeFileSync(nfsOut, await nfsRaw.getBuffer(JimpMime.jpeg, { quality: 88 }));
  console.log(`POSTER FIXED | nfs-meet-and-flick.jpg -> ${nfsRaw.bitmap.width}x${nfsRaw.bitmap.height}`);

  // 2. Crop clean white studio portrait (removing bottom AWS Summit banner cleanly)
  const studioOrig = await Jimp.read(path.join(ROOT, "IMG_6920_Original.JPG"));
  console.log(`STUDIO ORIG: ${studioOrig.bitmap.width}x${studioOrig.bitmap.height}`);

  const heroCrop = studioOrig.clone().crop({
    x: 0,
    y: 0,
    w: studioOrig.bitmap.width,
    h: 1365,
  });
  fs.writeFileSync(
    path.join(PORTRAITS_DIR, "bryson-hero.jpg"),
    await heroCrop.getBuffer(JimpMime.jpeg, { quality: 90 })
  );
  console.log(`PORTRAIT | bryson-hero.jpg -> ${heroCrop.bitmap.width}x${heroCrop.bitmap.height}`);

  const devCrop = studioOrig
    .clone()
    .crop({
      x: 70,
      y: 0,
      w: studioOrig.bitmap.width - 140,
      h: 1360,
    })
    .greyscale()
    .contrast(0.14);
  fs.writeFileSync(
    path.join(PORTRAITS_DIR, "bryson-dev.jpg"),
    await devCrop.getBuffer(JimpMime.jpeg, { quality: 90 })
  );
  console.log(`PORTRAIT | bryson-dev.jpg -> ${devCrop.bitmap.width}x${devCrop.bitmap.height}`);

  // About portrait from daylight Deck 8A shot
  fs.copyFileSync(
    path.join(STAGING_DIR, "bryson-1679.jpg"),
    path.join(PORTRAITS_DIR, "bryson-about.jpg")
  );
  console.log("PORTRAIT | bryson-about.jpg copied from bryson-1679.jpg (1500x2000)");

  // 3. Curate 8 Creative photographs
  const creativePhotoMap = [
    ["bryson-0951.jpg", "bronze-doors-profile.jpg"],
    ["bryson-0949.jpg", "bronze-doors-front.jpg"],
    ["bryson-4542.jpg", "live-dj-set-pioneer.jpg"],
    ["bryson-1679.jpg", "deck-8a-editorial.jpg"],
    ["bryson-2043.jpg", "urban-streetwear-editorial.jpg"],
    ["bryson-2249.jpg", "night-deck-portrait.jpg"],
    ["bryson-2188.jpg", "night-street-lookbook.jpg"],
    ["bryson-3390.jpg", "broadcast-production-desk.jpg"],
  ];

  for (const [srcName, destName] of creativePhotoMap) {
    fs.copyFileSync(
      path.join(STAGING_DIR, srcName),
      path.join(CREATIVE_PHOTO_DIR, destName)
    );
    console.log(`CREATIVE PHOTO | ${destName}`);
  }

  // 4. Remove excluded laptop Live Photo MP4s & staging directory
  for (const vid of ["live-motion-4649.mp4", "live-motion-6265.mp4"]) {
    const vp = path.join(VIDEOS_DIR, vid);
    if (fs.existsSync(vp)) {
      fs.unlinkSync(vp);
      console.log(`REMOVED EXCLUDED VIDEO | ${vid}`);
    }
  }
  if (fs.existsSync(path.join(VIDEOS_DIR, ".")) && fs.readdirSync(VIDEOS_DIR).length === 0) {
    fs.rmdirSync(VIDEOS_DIR);
  }
  fs.rmSync(path.join(ROOT, "public", "assets", "staging"), { recursive: true, force: true });
  console.log("CLEANUP | Removed staging/ directory");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
