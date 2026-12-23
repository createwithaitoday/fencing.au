import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { cities } from "@/data/locations";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Colorbond Fencing Locations | Sydney, Melbourne and Brisbane",
  description:
    "Browse Fencing.au service locations for Colorbond fencing, gates and fence extensions in Sydney, Melbourne and Brisbane.",
  path: "/locations/",
});

const cards = [
  {
    city: cities.sydney,
    image: images.sydney,
    text: "Colorbond fencing, gates and extensions across Greater Sydney suburbs.",
  },
  {
    city: cities.melbourne,
    image: images.melbourne,
    text: "Colorbond fencing, gates and extensions throughout Melbourne and surrounding service areas.",
  },
  {
    city: cities.brisbane,
    image: images.brisbane,
    text: "Colorbond fencing, gates and extensions throughout Brisbane and surrounding service areas.",
  },
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Locations", path: "/locations/" }]} />
      <PageHero
        kicker="Locations"
        title="Colorbond fencing locations"
        text="Choose a city to view the current service suburbs. Include the suburb with your enquiry so the project can be assessed."
        image="/images/fence-01.webp"
        alt="Colorbond fence for a location quotation"
      />
      <section className="wrap py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          {cards.map((card) => (
            <Link key={card.city.slug} href={`/${card.city.slug}/`} className="location-card">
              <div className="location-card-media">
                <Image src={card.image.src} alt={card.image.alt} fill sizes="(min-width: 980px) 33vw, 100vw" />
              </div>
              <div className="location-card-copy">
                <p className="kicker">{card.city.state}</p>
                <h2>{card.city.name}</h2>
                <p>{card.text}</p>
                <span>{card.city.suburbs.length} suburbs</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
