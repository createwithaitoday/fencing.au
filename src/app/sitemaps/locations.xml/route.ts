import { publishedSuburbs } from "@/data/locations";
import { siteUrl } from "@/data/site";
import { locationDb, regionUrl, regions } from "@/lib/locations-db";

export function GET() {
  const urls = [
    "/locations/",
    "/locations/sydney/",
    "/locations/melbourne/",
    "/locations/brisbane/",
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
    ...publishedSuburbs.map((suburb) => `/${suburb.city}/${suburb.slug}/`),
    ...locationDb.councils.map((council) => council.seoUrl),
    ...locationDb.suburbs.filter((suburb) => suburb.status === "active").map((suburb) => suburb.seoUrl),
    ...regions.map((region) => regionUrl(region.market, region.slug)),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...new Set(urls)].map((path) => `  <url><loc>${siteUrl()}${path}</loc></url>`).join("\n")}
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
