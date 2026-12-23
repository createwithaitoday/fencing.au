import { pages } from "@/data/pages";
import { siteUrl } from "@/data/site";

export function GET() {
  const urls = ["/", "/about/", "/contact/", "/get-a-quote/", "/locations/", ...pages.map((page) => page.path)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...new Set(urls)].map((path) => `  <url><loc>${siteUrl()}${path}</loc></url>`).join("\n")}
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
