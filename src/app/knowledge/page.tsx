import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { articles } from "@/data/articles";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Colorbond Fencing Knowledge Centre",
  description: "Guides to Colorbond fencing, gates, colours, profiles and fence extensions.",
  path: "/knowledge/",
});

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Knowledge centre", path: "/knowledge/" }]} />
      <section className="wrap page-section">
        <p className="kicker">Knowledge centre</p>
        <h1 className="mt-3 max-w-3xl text-5xl">Colorbond fencing, gates and extensions explained</h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--ink-soft)]">
          Practical Australian guides for choosing, quoting and comparing Colorbond fencing products.
        </p>
        <form className="mt-8" action="/search/" method="get">
          <label className="field">
            Search the knowledge centre
            <input name="q" placeholder="How high can my boundary fence be?" />
          </label>
          <button className="btn btn-copper mt-4" type="submit">Search</button>
        </form>
        <div className="knowledge-grid">
          {articles.map((article) => (
            <Link key={article.slug} href={`/knowledge/${article.slug}/`} className="knowledge-card">
              <h2 className="text-2xl">{article.h1}</h2>
              <p className="text-[var(--ink-soft)]">{article.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
