import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { getRegion, locationDb, regionUrl, regions, suburbsForRegion } from "@/lib/locations-db";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return regions.map((region) => ({ market: region.market, slug: region.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ market: string; slug: string }> }) {
  const { market, slug } = await params;
  const region = getRegion(market, slug);
  if (!region) return {};
  return pageMetadata({
    title: `Colorbond Fencing ${region.name}`,
    description: `Colorbond fencing, gates and fence extensions across ${region.name}. Browse councils and verified suburbs.`,
    path: regionUrl(market, slug),
  });
}

export default async function Page({ params }: { params: Promise<{ market: string; slug: string }> }) {
  const { market, slug } = await params;
  const region = getRegion(market, slug);
  if (!region) notFound();
  const suburbs = suburbsForRegion(region);
  const councils = locationDb.councils.filter((council) =>
    "councils" in region && region.councils
      ? region.councils.includes(council.slug as never)
      : suburbs.some((suburb) => suburb.councilSlug === council.slug),
  );

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Locations", path: "/locations/" }, { name: region.name, path: regionUrl(market, slug) }]} />
      <PageHero
        kicker={market}
        title={`Colorbond fencing in ${region.name}`}
        text={`${region.name} includes ${councils.length} council areas and ${suburbs.length} verified suburbs or localities. This page does not claim a local office in the region.`}
        image={images.hero.src}
        alt={images.hero.alt}
      />
      <section className="wrap page-section">
        <h2>Councils</h2>
        <div className="council-grid">
          {councils.map((council) => (
            <Link key={council.slug} href={council.seoUrl}>
              <strong>{council.name}</strong>
              <span>{council.suburbCount} localities</span>
            </Link>
          ))}
        </div>
        <h2 className="mt-10">Suburbs and localities</h2>
        <ul className="suburb-list md:grid-cols-3">
          {suburbs.map((suburb) => (
            <li key={suburb.id}><Link href={suburb.seoUrl}>{suburb.name}</Link></li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
