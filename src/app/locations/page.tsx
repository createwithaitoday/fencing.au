import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { LocationFinder } from "@/components/LocationFinder";
import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { locationDb, marketCounts } from "@/lib/locations-db";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Colorbond Fencing Locations | Melbourne, Brisbane and Sydney",
  description:
    "Find Colorbond fencing locations across Greater Melbourne, South-East Queensland and Greater Sydney, including councils and verified suburbs.",
  path: "/locations/",
});

export default function Page() {
  const counts = marketCounts();
  const cards = [
    { href: "/locations/melbourne/", city: "Melbourne", state: "VIC", image: images.melbourne, count: counts.melbourne, councils: locationDb.councils.filter((item) => item.market === "melbourne").length },
    { href: "/locations/brisbane/", city: "Brisbane", state: "QLD", image: images.brisbane, count: counts.brisbane, councils: locationDb.councils.filter((item) => item.market === "brisbane").length },
    { href: "/locations/sydney/", city: "Sydney", state: "NSW", image: images.sydney, count: counts.sydney, councils: locationDb.councils.filter((item) => item.market === "sydney").length },
  ];

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Locations", path: "/locations/" }]} />
      <PageHero
        kicker="Locations"
        title="Colorbond fencing locations"
        text="Search a suburb, choose a council, or browse Greater Melbourne, South-East Queensland and Greater Sydney. Surrounding regional areas are listed with their own regional identity."
        image="/images/fence-01.webp"
        alt="Colorbond fence for a location quotation"
      />
      <section className="wrap page-section">
        <LocationFinder
          councils={locationDb.councils.map((council) => ({
            slug: council.slug,
            name: council.name,
            suburbCount: council.suburbCount,
            seoUrl: council.seoUrl,
            market: council.market,
          }))}
        />
        <div className="location-card-grid mt-10 lg:grid-cols-3">
          {cards.map((card) => (
            <Link key={card.href} href={card.href} className="location-card">
              <div className="location-card-media">
                <Image src={card.image.src} alt={card.image.alt} fill sizes="(min-width: 980px) 33vw, 100vw" />
              </div>
              <div className="location-card-copy">
                <p className="kicker">{card.state}</p>
                <h2>{card.city}</h2>
                <p>{card.councils} councils · {card.count} verified suburbs and localities</p>
                <span>Explore {card.city}</span>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-8">
          Existing city pages remain available for <Link href="/melbourne/">Melbourne</Link>, <Link href="/brisbane/">Brisbane</Link> and <Link href="/sydney/">Sydney</Link>.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
