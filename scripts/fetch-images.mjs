// Downloads the original I4SAFE photographs from i4safemsj.net once,
// converts them to WebP (two sizes) and writes src/photos.json with
// dimensions so pages can reserve space and avoid layout shift.
// Run: node scripts/fetch-images.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const BASE = 'https://www.i4safemsj.net/wp-content/uploads/';
const OUT = new URL('../public/assets/photos/', import.meta.url).pathname;
const RAW = new URL('../.cache/raw/', import.meta.url).pathname;
const MANIFEST = new URL('../src/photos.json', import.meta.url).pathname;

// local name -> original upload path
export const SOURCES = {
  'logo-colour': '2025/10/cropped-logo2.png',
  'hub-project': '2025/10/1000499595.jpg',
  'reintegration-a': '2025/10/1000499593.jpg',
  'reintegration-b': '2025/10/1000499599-1.png',
  'youth-chapter': '2025/10/IMG_20251020_121647_4291.jpg',
  'community-dialogue': '2025/10/WhatsApp-Image-2025-10-31-at-17.43.34_3427e39e.jpg',
  'digital-cafe': '2025/10/images-2.jpg',
  'youth-camp': '2024/04/WhatsApp-Image-2024-04-28-at-08.45.49_1907ded0-1.jpg',
  'germany-workshop': '2024/10/1726130211042-1.jpg',
  'csam-awareness': '2024/04/70574924-c496-4302-9e59-8d004d8154ff-1.jpeg',
  'membership-graphic': '2025/10/grants_missing-and-exploited-children-issues-response-improvement-program-450x270-1-300x180-1.png',
  // people
  'team-olawuyi': '2025/10/IMG-20220712-WA0036.jpg',
  'team-adejola': '2025/10/IMG-20220712-WA0035.jpg',
  'team-taiwo': '2025/10/IMG-20220712-WA0033.jpg',
  'team-chibiko': '2025/10/IMG-20220715-WA0050-e1657915150532.jpg',
  'adv-loredana': '2025/10/andreea3-1.jpg',
  'adv-tiwary': '2025/10/Director-1.jpeg',
  'adv-yadav': '2025/10/Yadav.jpg',
  'adv-siyanga': '2025/10/IMG-20231128-WA0001.jpg',
  'adv-bongay': '2025/10/IMG-20240831-WA0016.jpg',
  'staff-adeleke': '2025/10/Ay-new-photo.png',
  'staff-adelaja': '2025/10/d808f956-a076-4e40-bc22-c96b04215560.jpeg',
  'staff-obanla': '2025/10/Obanla-Solomon-e1701729065889.jpg',
  'staff-akinlolu': '2025/10/IMG_4311.jpeg',
  'staff-david': '2025/10/David4-I4SAFE.jpg',
  'staff-bala': '2025/10/WhatsApp-Image-2025-10-28-at-12.30.07_a2839d62.jpg',
  'youth-boluwatife': '2025/10/IMG_20251020_121647_4291.jpg',
  'youth-blessing': '2025/10/WhatsApp-Image-2025-10-28-at-12.27.05_bbd03c45.jpg',
  'youth-esther': '2025/10/WhatsApp-Image-2025-10-28-at-12.27.06_7886fb82.jpg',
  'youth-dorcas': '2025/10/WhatsApp-Image-2025-10-28-at-12.27.06_eddd9a8d.jpg',
  'youth-ghaniyyah': '2025/10/WhatsApp-Image-2025-10-28-at-12.27.07_55c79ae0.jpg',
};
// gallery (July 2026 uploads)
[
  '10.39.41-AM-1', '10.39.41-AM', '10.38.38-AM', '10.38.38-AM-2', '10.38.38-AM-1',
  '10.38.37-AM', '10.31.14-AM', '10.31.14-AM-1', '10.31.13-AM-1', '10.31.13-AM',
  '10.39.42-AM-2', '10.39.42-AM-1', '10.38.38-AM-3', '10.39.42-AM', '10.31.14-AM-2',
  '10.38.37-AM-1',
].forEach((s, i) => {
  SOURCES[`gallery-${String(i + 1).padStart(2, '0')}`] = `2026/07/WhatsApp-Image-2026-07-30-at-${s}.jpeg`;
});

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  await fs.mkdir(RAW, { recursive: true });
  const manifest = {};
  for (const [name, rel] of Object.entries(SOURCES)) {
    const ext = path.extname(rel);
    const rawFile = path.join(RAW, name + ext);
    try {
      await fs.access(rawFile);
    } catch {
      const res = await fetch(BASE + rel);
      if (!res.ok) { console.warn('MISSING', name, res.status, rel); continue; }
      await fs.writeFile(rawFile, Buffer.from(await res.arrayBuffer()));
    }
    const img = sharp(rawFile).rotate();
    const meta = await img.metadata();
    const w = meta.autoOrient?.width ?? meta.width;
    const h = meta.autoOrient?.height ?? meta.height;
    const isLogo = name.startsWith('logo');
    if (isLogo) {
      await sharp(rawFile).png().toFile(path.join(OUT, name + '.png'));
      manifest[name] = { w, h, src: `/assets/photos/${name}.png`, orig: rel };
      continue;
    }
    const sizes = [];
    for (const width of [640, 1280]) {
      const target = Math.min(width, w);
      const file = `${name}-${width}.webp`;
      await sharp(rawFile).rotate().resize({ width: target, withoutEnlargement: true })
        .webp({ quality: 78 }).toFile(path.join(OUT, file));
      sizes.push({ width: target, file: `/assets/photos/${file}` });
    }
    manifest[name] = { w, h, sizes, orig: rel };
    console.log('ok', name, `${w}x${h}`);
  }
  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
  console.log('wrote', Object.keys(manifest).length, 'images');
}
main();
