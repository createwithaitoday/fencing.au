import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { searchSite } from "@/lib/search";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Search Fencing.au",
  description: "Search Colorbond colours, fencing services, knowledge articles and suburbs.",
  path: "/search/",
});

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const hits = searchSite(q);
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Search", path: "/search/" }]} />
      <section className="wrap page-section">
        <p className="kicker">Search</p>
        <h1 className="mt-3 text-5xl">Find colours, suburbs and fencing answers</h1>
        <form className="mt-6" action="/search/" method="get">
          <label className="field">
            Ask a question or enter a suburb
            <input name="q" defaultValue={q} placeholder="What is the difference between Monument and Woodland Grey?" />
          </label>
          <button className="btn btn-copper mt-4" type="submit">Search</button>
        </form>
        <div className="mt-8 grid gap-4">
          {hits.map((hit) => (
            <Link key={`${hit.group}-${hit.href}`} href={hit.href} className="search-hit">
              <p className="kicker">{hit.group}</p>
              <h2>{hit.title}</h2>
              <p>{hit.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
