import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { LocationFinder } from "@/components/LocationFinder";
import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { locationDb, marketCounts, regionUrl, regions } from "@/lib/locations-db";
import { pageMetadata } from "@/lib/seo";

const titles = {
  sydney: "Greater Sydney and surrounding NSW",
  melbourne: "Greater Melbourne and surrounding Victoria",
  brisbane: "Greater Brisbane and South-East Queensland",
} as const;

export function generateStaticParams() {
  return [{ market: "sydney" }, { market: "melbourne" }, { market: "brisbane" }];
}

export async function generateMetadata({ params }: { params: Promise<{ market: string }> }) {
  const { market } = await params;
  if (!(market in titles)) return {};
  return pageMetadata({
    title: `Colorbond Fencing Locations | ${titles[market as keyof typeof titles]}`,
    description: `Browse councils and verified suburbs for Colorbond fencing across ${titles[market as keyof typeof titles]}.`,
    path: `/locations/${market}/`,
  });
}

export default async function Page({ params }: { params: Promise<{ market: string }> }) {
  const { market } = await params;
  if (!(market in titles)) notFound();
  const counts = marketCounts();
  const councils = locationDb.councils.filter((council) => council.market === market);
  const marketRegions = regions.filter((region) => region.market === market);

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Locations", path: "/locations/" }, { name: titles[market as keyof typeof titles], path: `/locations/${market}/` }]} />
      <PageHero
        kicker="Locations"
        title={titles[market as keyof typeof titles]}
        text={`${counts[market as keyof typeof counts]} verified suburbs and localities are listed for this market. Greater metropolitan councils are shown separately from surrounding regional areas.`}
        image={images.hero.src}
        alt={images.hero.alt}
      />
      <section className="wrap page-section">
        <LocationFinder
          defaultState={market === "melbourne" ? "VIC" : market === "brisbane" ? "QLD" : "NSW"}
          suburbCount={counts[market as keyof typeof counts]}
          councils={councils.map((council) => ({
            slug: council.slug,
            name: council.name,
            suburbCount: council.suburbCount,
            seoUrl: council.seoUrl,
            market: council.market,
          }))}
        />
        <h2 className="mt-10">Regions</h2>
        <div className="council-grid">
          {marketRegions.map((region) => (
            <Link key={region.slug} href={regionUrl(region.market, region.slug)}>
              <strong>{region.name}</strong>
            </Link>
          ))}
        </div>
        <h2 className="mt-10">Councils</h2>
        <div className="council-grid">
          {councils.map((council) => (
            <Link key={council.slug} href={council.seoUrl}>
              <strong>{council.name}</strong>
              <span>{council.classification} · {council.suburbCount} localities</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
