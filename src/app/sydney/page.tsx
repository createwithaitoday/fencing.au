import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { cities } from "@/data/locations";
import { pageMetadata } from "@/lib/seo";

const city = cities.sydney;

export const metadata = pageMetadata({
  title: city.title,
  description: city.description,
  path: "/sydney/",
});

export default function Page() {
  const regions = [...new Set(city.suburbs.map((suburb) => suburb.region))];
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Locations", path: "/locations/" }, { name: "Sydney", path: "/sydney/" }]} />
      <PageHero kicker="Sydney" title={city.h1} text={city.intro} image="/images/fence-04.webp" alt="Colorbond fence for a Sydney quotation" />
      <section className="wrap py-12">
        <div className="flex flex-wrap gap-3">
          <Link href="/sydney/colorbond-fencing/" className="btn btn-copper">Colorbond fencing</Link>
          <Link href="/sydney/colorbond-gates/" className="btn btn-line">Colorbond gates</Link>
          <Link href="/sydney/colorbond-fence-extensions/" className="btn btn-line">Fence extensions</Link>
        </div>
        {regions.map((region) => (
          <div key={region} className="mt-10">
            <h2 className="text-3xl">{region}</h2>
            <ul className="mt-4 grid gap-2 md:grid-cols-3">
              {city.suburbs.filter((suburb) => suburb.region === region).map((suburb) => (
                <li key={suburb.slug}>
                  <Link href={`/sydney/${suburb.slug}/`}>{suburb.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
