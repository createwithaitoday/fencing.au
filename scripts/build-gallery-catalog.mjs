import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "images", "gallery");
const files = readdirSync(dir).filter((name) => name.endsWith(".webp"));
const skip =
  /laser-cut|timber|pool|logo|kitinsegments|happy|mascot|aluminium-slat|colorbond-fence-8|colorbond-fence-94|colorbond-fence-88|colorbond-fence-78|fence-04|black-flat-top|colorbond-fence-7\.webp|colorbond-fencing-10-result|^double-gate\.webp$|colorbond-fence-12-result|colorbond-gate-2-copy|colorbond-fencing-7\.webp|colorbond-fence-101-result-1-result|colorbond-fencing-84\.webp|colorbond-fencing-95-result|^fence-06\.webp$|^fence-08\.webp$|^fence-11\.webp$|^gate-single-04\.webp$|architectural-drawing|colorbondsinglegatekit|^gate-single-02\.webp$|package-picture|colorbond-fencing-1\.webp|colorbond-fencing-2\.webp|colorbond-fencing-4\.webp|colorbond-fencing-81\.webp|^colorbond-fence-77\.webp$|colorbond-fence-93-result-result|colorbond-fence-height-extension-3\.webp|colorbond-fence-height-extension-45-result|colorbond-fence-height-extension-51|colorbond-single-gate-copy|colorbondfence-9-result-result|^extension-11\.webp$|^gate-louvre\.webp$|^lattice-gate-3\.webp$/;

function categories(name) {
  const cats = ["Completed projects", "Residential fencing"];
  if (/gate/.test(name)) cats.push("Colorbond gates");
  if (/extension|louvre|lattice|slat/.test(name)) cats.push("Fence extensions");
  if (/monument/.test(name)) cats.push("Monument fencing");
  if (/woodland/.test(name)) cats.push("Woodland Grey fencing");
  if (/basalt/.test(name)) cats.push("Basalt fencing");
  if (/surfmist|cream/.test(name)) cats.push("Surfmist fencing");
  if (/side/.test(name)) cats.push("Side fences");
  if (/fence|colorbond/.test(name) && !/gate/.test(name)) {
    cats.push("Colorbond fencing installations", "Boundary fences");
  }
  if (!/monument|woodland|basalt|surfmist|cream/.test(name) && /fence|colorbond/.test(name)) {
    cats.push("Other Colorbond colours");
  }
  return [...new Set(cats)];
}

function captionFor(name) {
  if (/gate/.test(name)) return "Colorbond gate on a residential boundary";
  if (/louvre/.test(name)) return "Colorbond fence with louvre extension";
  if (/lattice/.test(name)) return "Colorbond fence with lattice top";
  if (/slat/.test(name)) return "Colorbond fence with horizontal slat extension";
  if (/extension/.test(name)) return "Colorbond fence height extension";
  if (/monument/.test(name)) return "Monument Colorbond fence";
  if (/woodland/.test(name)) return "Woodland Grey Colorbond fence";
  if (/basalt/.test(name)) return "Basalt Colorbond fence";
  if (/surfmist/.test(name)) return "Surfmist Colorbond fence";
  return "Completed Colorbond residential fence";
}

function fileHash(name) {
  return createHash("sha256").update(readFileSync(path.join(dir, name))).digest("hex");
}

function keepScore(name) {
  let score = 0;
  if (/^(fence|gate|extension)-\d/.test(name)) score += 40;
  if (!/all-fencing-images|optimized-www|copy|result-result|edited-edited/.test(name)) score += 20;
  if (!/result/.test(name)) score += 8;
  score += Math.min(readFileSync(path.join(dir, name)).length / 50000, 20);
  return score;
}

const uniqueByHash = new Map();
for (const name of files.filter((item) => !skip.test(item)).sort()) {
  const hash = fileHash(name);
  const current = uniqueByHash.get(hash);
  if (!current || keepScore(name) > keepScore(current)) {
    uniqueByHash.set(hash, name);
  }
}

const items = [...uniqueByHash.values()]
  .sort()
  .map((name) => {
    const caption = captionFor(name);
    return {
      src: `/images/gallery/${name}`,
      alt: caption,
      caption,
      categories: categories(name),
    };
  });

writeFileSync(path.join(process.cwd(), "src", "data", "gallery.json"), JSON.stringify(items, null, 2));
console.log(items.length);
