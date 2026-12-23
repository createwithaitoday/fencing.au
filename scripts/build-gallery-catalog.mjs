import { readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "public", "images", "gallery");
const files = readdirSync(dir).filter((name) => name.endsWith(".webp"));
const skip = /laser-cut|timber|pool|logo|kitinsegments|happy|mascot|aluminium-slat|colorbond-fence-8|colorbond-fence-94|colorbond-fence-88|colorbond-fence-78|fence-04/;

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

const items = files
  .filter((name) => !skip.test(name))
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
