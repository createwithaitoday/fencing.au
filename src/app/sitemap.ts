import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { colours } from "@/data/colours";
import { extensionStyles } from "@/data/extensions";
import { publishedSuburbs } from "@/data/locations";
import { pages } from "@/data/pages";
import { siteUrl } from "@/data/site";
import { locationDb, regionUrl, regions } from "@/lib/locations-db";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const staticPaths = [
    "/",
    "/get-a-quote/",
    "/contact/",
    "/about/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/knowledge/",
    "/locations/",
    "/locations/sydney/",
    "/locations/melbourne/",
    "/locations/brisbane/",
    "/sydney/",
    "/melbourne/",
    "/brisbane/",
    "/gallery/",
    "/videos/",
    "/search/",
    "/book-site-inspection/",
    "/colorbond-colours/",
    "/sydney/colorbond-fencing/",
    "/sydney/colorbond-gates/",
    "/sydney/colorbond-fence-extensions/",
    "/melbourne/colorbond-fencing/",
    "/melbourne/colorbond-gates/",
    "/melbourne/colorbond-fence-extensions/",
    "/brisbane/colorbond-fencing/",
    "/brisbane/colorbond-gates/",
    "/brisbane/colorbond-fence-extensions/",
    "/colorbond-fence-extensions/300mm/",
    "/colorbond-fence-extensions/600mm/",
    "/colorbond-fence-extensions/diy-kits/",
    "/colorbond-fence-extensions/installation/",
    "/colorbond-fence-extensions/post-profiles/",
    "/colorbond-fence-extensions/gate-extensions/",
    "/colorbond-fence-extensions/colours/",
    "/colorbond-fence-extensions/compatibility/",
    "/colorbond-fence-extensions/pricing/",
    "/colorbond-fence-extensions/faqs/",
    ...pages.map((page) => page.path),
    ...extensionStyles.map((style) => `/colorbond-fence-extensions/${style.slug}/`),
    ...articles.map((article) => `/knowledge/${article.slug}/`),
    ...colours.map((colour) => `/colorbond-colours/${colour.slug}/`),
    ...publishedSuburbs.map((suburb) => `/${suburb.city}/${suburb.slug}/`),
    ...locationDb.councils.map((council) => council.seoUrl),
    ...locationDb.suburbs.filter((suburb) => suburb.status === "active").map((suburb) => suburb.seoUrl),
    ...regions.map((region) => regionUrl(region.market, region.slug)),
  ];

  return [...new Set(staticPaths)].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date("2026-12-23"),
  }));
}
