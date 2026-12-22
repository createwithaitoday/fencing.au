import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { articles, getArticle } from "@/data/articles";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/knowledge/${article.slug}/`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Knowledge centre", path: "/knowledge/" }, { name: article.h1, path: `/knowledge/${article.slug}/` }]} />
      <article className="wrap prose-site py-10">
        <p className="kicker">Updated 22 December 2026</p>
        <h1 className="mt-3 text-5xl">{article.h1}</h1>
        <p className="mt-5 text-lg">{article.answer}</p>
        {article.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          Related: <Link href="/colorbond-fencing/">Colorbond fencing</Link>,{" "}
          <Link href="/colorbond-fence-extensions/">fence extensions</Link>,{" "}
          <Link href="/get-a-quote/">get a quote</Link>.
        </p>
      </article>
      <CtaBand />
    </>
  );
}
