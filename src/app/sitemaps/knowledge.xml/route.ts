import { articles } from "@/data/articles";
import { siteUrl } from "@/data/site";

export function GET() {
  const urls = ["/knowledge/", ...articles.map((article) => `/knowledge/${article.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${siteUrl()}${path}</loc></url>`).join("\n")}
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
