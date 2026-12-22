import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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
      <section className="wrap py-10">
        <p className="kicker">Knowledge centre</p>
        <h1 className="mt-3 text-5xl">Colorbond fencing, gates and extensions explained</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {articles.map((article) => (
            <Link key={article.slug} href={`/knowledge/${article.slug}/`} className="border border-[var(--line)] bg-[var(--paper)] p-5 no-underline">
              <h2 className="text-2xl">{article.h1}</h2>
              <p className="mt-2 text-[var(--ink-soft)]">{article.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
