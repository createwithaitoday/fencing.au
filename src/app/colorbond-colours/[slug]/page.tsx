import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { colourDisclaimer, colours, getColour } from "@/data/colours";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export function generateStaticParams() {
  return colours.map((colour) => ({ slug: colour.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const colour = getColour(slug);
  if (!colour) return {};
  return pageMetadata({
    title: `${colour.name} Colorbond Fencing Colour`,
    description: `${colour.summary} Compare official names, supplier terms and fencing uses for Melbourne, Brisbane and Sydney.`,
    path: `/colorbond-colours/${colour.slug}/`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const colour = getColour(slug);
  if (!colour) notFound();
  const faqs = [
    { q: `Is ${colour.name} an official Colorbond colour?`, a: colour.official ? `Yes. ${colour.name} is an official BlueScope Colorbond steel colour name.` : `${colour.name} is a common search term, not an official BlueScope colour name.` },
    { q: `Can ${colour.name} be used for gates and extensions?`, a: "Colour availability for sheets, frames, gates and extensions should be confirmed when quoting." },
  ];
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Colorbond colours", path: "/colorbond-colours/" },
    { name: colour.name, path: `/colorbond-colours/${colour.slug}/` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs items={crumbs} />
      <section className="wrap page-section colour-hero">
        <div className="colour-hero-swatch" style={{ background: colour.hex }} />
        <div>
          <p className="kicker">{colour.official ? "Official BlueScope name" : "Search variation"}</p>
          <h1>{colour.name} Colorbond fencing</h1>
          <p>{colour.summary}</p>
          {colour.mapsTo ? <p>See the official colour page for <Link href={`/colorbond-colours/${colour.mapsTo}/`}>{colour.mapsTo.replace("-", " ")}</Link>.</p> : null}
        </div>
      </section>
      <article className="wrap prose-site page-section">
        <h2>Appearance</h2>
        <p>{colour.appearance}</p>
        <h2>Official names and other terms</h2>
        <p>Official name: {colour.official ? colour.name : "None. This page records a search variation only."}</p>
        <p>Official alternative or historical names: {colour.officialAliases.join(", ") || "None recorded."}</p>
        <p>Supplier or customer terms: {colour.supplierTerms.join(", ") || "None recorded."}</p>
        <p>Spelling variations: {colour.spellingVariants.join(", ") || "None recorded."}.</p>
        <p>Common search variations: {colour.searchTerms.join(", ") || "None recorded."}.</p>
        <h2>Colour combinations</h2>
        <p>{colour.combinations}</p>
        <h2>Property suitability</h2>
        <p>{colour.suitability}</p>
        <h2>Fencing applications</h2>
        <p>{colour.applications}</p>
        <div className="my-6 grid gap-4 md:grid-cols-3">
          <Image src="/images/fence-01.webp" alt={`${colour.name} style Colorbond fencing example`} width={700} height={500} className="h-48 w-full object-cover" />
          <Image src="/images/gate-single-01.webp" alt="Colorbond gate matching a fence" width={700} height={500} className="h-48 w-full object-cover" />
          <Image src="/images/hero/lattice-street.webp" alt="Completed Colorbond boundary fence" width={700} height={500} className="h-48 w-full object-cover" />
        </div>
        <p>{colourDisclaimer}</p>
        <h2>Enquire in Melbourne, Brisbane or Sydney</h2>
        <p>
          Request a quotation or <Link href="/book-site-inspection/">book a free site inspection</Link> for a {colour.name} fence, gate or extension.
        </p>
        <h2>Related colours</h2>
        <ul>
          {colour.related.map((related) => (
            <li key={related}><Link href={`/colorbond-colours/${related}/`}>{related.replace(/-/g, " ")}</Link></li>
          ))}
        </ul>
        <h2>Related pages</h2>
        <ul>
          <li><Link href="/gallery/">Gallery</Link></li>
          <li><Link href="/knowledge/colorbond-fence-colours/">Colorbond fence colours guide</Link></li>
          <li><Link href="/colorbond-fencing/">Colorbond fencing</Link></li>
        </ul>
        <FaqList faqs={faqs} />
      </article>
      <CtaBand />
    </>
  );
}
