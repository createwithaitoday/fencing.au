import { mkdirSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const sources = [
  "C:/Users/Owner/Documents/Development/fencing.sydney/public/images",
  "C:/Users/Owner/Documents/Development/fencing.au/public/images",
];
const extra = [
  "C:/Users/Owner/Documents/Development/fencing.sydney",
];
const outDir = path.join(process.cwd(), "public", "images", "gallery");
mkdirSync(outDir, { recursive: true });

const skip = /timber|pool|retaining|happy customer|logo|temporary|glass/i;
const files = [];
for (const dir of sources) {
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir)) {
    if (!/\.(jpe?g|png|webp)$/i.test(name) || skip.test(name)) continue;
    files.push(path.join(dir, name));
  }
}
for (const dir of extra) {
  for (const name of readdirSync(dir)) {
    if (!/extension|colorbond|gate/i.test(name) || skip.test(name)) continue;
    if (!/\.(jpe?g|png|webp)$/i.test(name)) continue;
    files.push(path.join(dir, name));
  }
}

const seen = new Set();
let imported = 0;
let duplicates = 0;
for (const file of files) {
  const base = path.basename(file).toLowerCase().replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (seen.has(base)) {
    duplicates += 1;
    continue;
  }
  seen.add(base);
  const dest = path.join(outDir, `${base}.webp`);
  await sharp(file).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 74 }).toFile(dest);
  imported += 1;
}
console.log(JSON.stringify({ imported, duplicates, totalSources: files.length }, null, 2));
