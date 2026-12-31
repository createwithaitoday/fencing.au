import { articles } from "@/data/articles";
import { colours } from "@/data/colours";
import { pages } from "@/data/pages";
import { searchLocations } from "@/lib/locations-db";

export type SearchHit = { title: string; href: string; summary: string; group: string };

export function searchSite(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];

  for (const colour of colours) {
    const hay = [colour.name, colour.summary, ...colour.officialAliases, ...colour.supplierTerms, ...colour.searchTerms].join(" ").toLowerCase();
    if (hay.includes(q) || q.split(" ").some((part) => part.length > 3 && hay.includes(part))) {
      hits.push({ title: colour.name, href: `/colorbond-colours/${colour.slug}/`, summary: colour.summary, group: "Colours" });
    }
  }

  for (const article of articles) {
    const hay = `${article.title} ${article.description} ${article.answer} ${article.body.join(" ")}`.toLowerCase();
    if (hay.includes(q) || q.split(" ").filter((part) => part.length > 3).some((part) => hay.includes(part))) {
      hits.push({ title: article.h1, href: `/knowledge/${article.slug}/`, summary: article.description, group: "Knowledge" });
    }
  }

  for (const page of pages) {
    const hay = `${page.title} ${page.description} ${page.answer}`.toLowerCase();
    if (hay.includes(q) || q.split(" ").filter((part) => part.length > 3).some((part) => hay.includes(part))) {
      hits.push({ title: page.h1, href: page.path, summary: page.description, group: "Services" });
    }
  }

  for (const suburb of searchLocations(query, 8)) {
    hits.push({
      title: `${suburb.name} ${suburb.postcode}`,
      href: suburb.seoUrl,
      summary: `${suburb.councilName}, ${suburb.region}`,
      group: "Locations",
    });
  }

  if (/video|youtube/.test(q)) {
    hits.unshift({
      title: "Colorbond fencing videos",
      href: "/videos/",
      summary: "Watch Colorbond fencing, gate and fence extension videos.",
      group: "Services",
    });
  }

  if (/high|height/.test(q) && /fence|boundary/.test(q)) {
    hits.unshift({
      title: "Fence height and extensions",
      href: "/knowledge/300mm-or-600mm-extensions/",
      summary: "Residential Colorbond fences are commonly 1.5m, 1.8m or 2.1m. Extensions of 300mm or 600mm may be possible on a suitable existing fence, subject to local rules.",
      group: "Knowledge",
    });
  }

  if (/slimline|standard post|c-post|c post/.test(q)) {
    hits.unshift({
      title: "Standard and slimline posts",
      href: "/colorbond-fence-extensions/post-profiles/",
      summary: "The extension post must match the existing C-post profile, such as Standard or Slimline.",
      group: "Products",
    });
  }

  if (/brick/.test(q) && /colour|color/.test(q)) {
    hits.unshift({
      title: "Colours for brick homes",
      href: "/colorbond-colours/woodland-grey/",
      summary: "Woodland Grey, Paperbark and Monument are commonly compared against brick exteriors. Confirm the colour in daylight.",
      group: "Colours",
    });
  }

  if (/monument|woodland/.test(q) && /differen|versus|vs|or/.test(q)) {
    hits.unshift({
      title: "Monument and Woodland Grey",
      href: "/colorbond-colours/monument/",
      summary: "Monument is a deeper charcoal. Woodland Grey is a dark grey-green.",
      group: "Colours",
    });
  }

  return hits.slice(0, 30);
}
