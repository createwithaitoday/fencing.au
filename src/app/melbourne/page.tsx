import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { LocationFinder } from "@/components/LocationFinder";
import { PageHero } from "@/components/PageHero";
import { cities } from "@/data/locations";
import { locationDb, marketCounts } from "@/lib/locations-db";
import { pageMetadata } from "@/lib/seo";

const city = cities.melbourne;

export const metadata = pageMetadata({
  title: city.title,
  description: city.description,
  path: "/melbourne/",
});

export default function Page() {
  const counts = marketCounts();
  const councils = locationDb.councils.filter((council) => council.market === "melbourne");
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Melbourne", path: "/melbourne/" }]} />
      <PageHero kicker="Melbourne" title={city.h1} text={`${city.intro} ${counts.melbourne} verified suburbs and localities are listed across Greater Melbourne and surrounding Victorian regions.`} image="/images/fence-01.webp" alt="Colorbond fence for a Melbourne quotation" />
      <section className="wrap page-section">
        <div className="flex flex-wrap gap-3">
          <Link href="/melbourne/colorbond-fencing/" className="btn btn-line">Colorbond fencing</Link>
          <Link href="/melbourne/colorbond-gates/" className="btn btn-line">Colorbond gates</Link>
          <Link href="/melbourne/colorbond-fence-extensions/" className="btn btn-line">Fence extensions</Link>
          <Link href="/locations/melbourne/" className="btn btn-line">Full Melbourne directory</Link>
        </div>
        <div className="mt-8">
          <LocationFinder
            defaultState="VIC"
            suburbCount={counts.melbourne}
            councils={councils.map((council) => ({
              slug: council.slug,
              name: council.name,
              suburbCount: council.suburbCount,
              seoUrl: council.seoUrl,
              market: council.market,
            }))}
          />
        </div>
        <h2 className="mt-10 text-3xl">Councils</h2>
        <div className="council-grid">
          {councils.map((council) => (
            <Link key={council.slug} href={council.seoUrl}>
              <strong>{council.name}</strong>
              <span>{council.region} · {council.suburbCount} localities</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
