import { siteUrl } from "@/data/site";

export function GET() {
  const base = siteUrl();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${base}/sitemap.xml</loc></sitemap>
  <sitemap><loc>${base}/sitemaps/pages.xml</loc></sitemap>
  <sitemap><loc>${base}/sitemaps/locations.xml</loc></sitemap>
  <sitemap><loc>${base}/sitemaps/knowledge.xml</loc></sitemap>
</sitemapindex>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
