import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { LocationFinder } from "@/components/LocationFinder";
import { PageHero } from "@/components/PageHero";
import { cities } from "@/data/locations";
import { locationDb, marketCounts } from "@/lib/locations-db";
import { pageMetadata } from "@/lib/seo";

const city = cities.brisbane;

export const metadata = pageMetadata({
  title: city.title,
  description: city.description,
  path: "/brisbane/",
});

export default function Page() {
  const counts = marketCounts();
  const councils = locationDb.councils.filter((council) => council.market === "brisbane");
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Brisbane", path: "/brisbane/" }]} />
      <PageHero kicker="Brisbane" title={city.h1} text={`${city.intro} ${counts.brisbane} verified suburbs and localities are listed across Greater Brisbane and South-East Queensland.`} image="/images/fence-02.webp" alt="Colorbond fence for a Brisbane quotation" />
      <section className="wrap page-section">
        <div className="flex flex-wrap gap-3">
          <Link href="/brisbane/colorbond-fencing/" className="btn btn-line">Colorbond fencing</Link>
          <Link href="/brisbane/colorbond-gates/" className="btn btn-line">Colorbond gates</Link>
          <Link href="/brisbane/colorbond-fence-extensions/" className="btn btn-line">Fence extensions</Link>
          <Link href="/locations/brisbane/" className="btn btn-line">Full Brisbane directory</Link>
        </div>
        <div className="mt-8">
          <LocationFinder
            defaultState="QLD"
            suburbCount={counts.brisbane}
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
