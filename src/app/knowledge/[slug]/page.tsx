import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { articles, getArticle } from "@/data/articles";
import { pageMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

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
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 4);
  const faqs = [
    { q: article.h1, a: article.answer },
    { q: "How do I get a project-specific answer?", a: "Send the suburb, measurements and photographs, or book a free site inspection." },
  ];
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Knowledge centre", path: "/knowledge/" },
    { name: article.h1, path: `/knowledge/${article.slug}/` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={articleSchema(article.title, article.description, `/knowledge/${article.slug}/`)} />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs items={crumbs} />
      <article className="wrap knowledge-article">
        <p className="kicker">Updated 22 December 2026</p>
        <h1 className="mt-3 text-5xl">{article.h1}</h1>
        <p className="mt-5 text-lg">{article.answer}</p>
        <div className="info-card my-8">
          <strong>Key point</strong>
          <p>{article.answer}</p>
        </div>
        <Image src="/images/fence-01.webp" alt="Colorbond fence used to illustrate a knowledge article" width={1200} height={700} className="my-6 h-72 w-full object-cover" />
        {article.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>Related pages</h2>
        <p>
          <Link href="/colorbond-fencing/">Colorbond fencing</Link>,{" "}
          <Link href="/colorbond-colours/">colour chart</Link>,{" "}
          <Link href="/colorbond-fence-extensions/">fence extensions</Link>,{" "}
          <Link href="/gallery/">gallery</Link> and{" "}
          <Link href="/book-site-inspection/">free site inspection</Link>.
        </p>
        <h2>Questions</h2>
        <FaqList faqs={faqs} />
        <h2>Related articles</h2>
        <div className="knowledge-grid">
          {related.map((item) => (
            <Link key={item.slug} href={`/knowledge/${item.slug}/`} className="knowledge-card">
              <strong>{item.h1}</strong>
              <span>{item.description}</span>
            </Link>
          ))}
        </div>
      </article>
      <CtaBand />
    </>
  );
}
