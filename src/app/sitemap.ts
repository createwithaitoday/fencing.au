import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { extensionStyles } from "@/data/extensions";
import { publishedSuburbs } from "@/data/locations";
import { pages } from "@/data/pages";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const staticPaths = [
    "/",
    "/get-a-quote/",
    "/contact/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/knowledge/",
    "/locations/",
    "/sydney/",
    "/melbourne/",
    "/brisbane/",
    "/sydney/colorbond-fencing/",
    "/sydney/colorbond-gates/",
    "/sydney/colorbond-fence-extensions/",
    "/melbourne/colorbond-fencing/",
    "/melbourne/colorbond-gates/",
    "/melbourne/colorbond-fence-extensions/",
    "/brisbane/colorbond-fencing/",
    "/brisbane/colorbond-gates/",
    "/brisbane/colorbond-fence-extensions/",
    "/colorbond-fence-colours/",
    "/colorbond-fence-extensions/300mm/",
    "/colorbond-fence-extensions/600mm/",
    "/colorbond-fence-extensions/diy-kits/",
    "/colorbond-fence-extensions/installation/",
    "/colorbond-fence-extensions/post-profiles/",
    "/colorbond-fence-extensions/gate-extensions/",
    ...pages.map((page) => page.path),
    ...extensionStyles.map((style) => `/colorbond-fence-extensions/${style.slug}/`),
    ...articles.map((article) => `/knowledge/${article.slug}/`),
    ...publishedSuburbs.map((suburb) => `/${suburb.city}/${suburb.slug}/`),
  ];

  return [...new Set(staticPaths)].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date("2026-12-22"),
  }));
}
