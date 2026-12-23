import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { LocationFinder } from "@/components/LocationFinder";
import { PageHero } from "@/components/PageHero";
import { cities } from "@/data/locations";
import { locationDb, marketCounts } from "@/lib/locations-db";
import { pageMetadata } from "@/lib/seo";

const city = cities.sydney;

export const metadata = pageMetadata({
  title: city.title,
  description: city.description,
  path: "/sydney/",
});

export default function Page() {
  const counts = marketCounts();
  const councils = locationDb.councils.filter((council) => council.market === "sydney");
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Locations", path: "/locations/" }, { name: "Sydney", path: "/sydney/" }]} />
      <PageHero kicker="Sydney" title={city.h1} text={`${city.intro} ${counts.sydney} verified suburbs and localities are now listed across Greater Sydney and surrounding NSW service areas.`} image="/images/fence-07.webp" alt="Colorbond fence for a Sydney quotation" />
      <section className="wrap page-section">
        <div className="flex flex-wrap gap-3">
          <Link href="/sydney/colorbond-fencing/" className="btn btn-copper">Colorbond fencing</Link>
          <Link href="/sydney/colorbond-gates/" className="btn btn-line">Colorbond gates</Link>
          <Link href="/sydney/colorbond-fence-extensions/" className="btn btn-line">Fence extensions</Link>
          <Link href="/locations/sydney/" className="btn btn-line">Full Sydney directory</Link>
        </div>
        <div className="mt-8">
          <LocationFinder
            defaultState="NSW"
            suburbCount={counts.sydney}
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
        <h2 className="mt-10 text-3xl">Existing Sydney suburb pages</h2>
        <ul className="suburb-list">
          {city.suburbs.map((suburb) => (
            <li key={suburb.slug}><Link href={`/sydney/${suburb.slug}/`}>{suburb.name}</Link></li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
