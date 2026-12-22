import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { getCity, getSuburb, relatedSuburbs } from "@/data/locations";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

const servicePages = {
  "colorbond-fencing": {
    title: "Colorbond Fencing",
    image: images.hero,
    body: "New Colorbond fencing and replacement boundaries can be quoted for this city. Provide the suburb, length, height, colour and photographs.",
  },
  "colorbond-gates": {
    title: "Colorbond Gates",
    image: images.gateSingle,
    body: "Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement. Provide the opening width, height and photographs.",
  },
  "colorbond-fence-extensions": {
    title: "Colorbond Fence Extensions",
    image: images.louvre,
    body: "Louvre, slat, lattice and sheet extensions can be quoted where the existing fence is suitable. Upload photographs of the posts and fence line.",
  },
} as const;

export function citySlugParams(citySlug: "melbourne" | "brisbane") {
  const city = getCity(citySlug);
  return [
    ...Object.keys(servicePages).map((slug) => ({ slug })),
    ...(city?.suburbs.filter((suburb) => suburb.published).map((suburb) => ({ slug: suburb.slug })) || []),
  ];
}

export function citySlugMetadata(citySlug: "melbourne" | "brisbane", slug: string) {
  const city = getCity(citySlug);
  if (!city) return {};
  const service = servicePages[slug as keyof typeof servicePages];
  if (service) {
    return pageMetadata({
      title: `${service.title} ${city.name}`,
      description: `${service.title} quotations for ${city.name}. ${service.body}`,
      path: `/${citySlug}/${slug}/`,
      image: service.image.src,
    });
  }
  const suburb = getSuburb(citySlug, slug);
  if (!suburb) return {};
  return pageMetadata({
    title: suburb.title,
    description: suburb.description,
    path: `/${citySlug}/${suburb.slug}/`,
  });
}

export function CitySlugPage({ citySlug, slug }: { citySlug: "melbourne" | "brisbane"; slug: string }) {
  const city = getCity(citySlug);
  if (!city) notFound();
  const service = servicePages[slug as keyof typeof servicePages];
  if (service) {
    return (
      <>
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: city.name, path: `/${citySlug}/` }, { name: service.title, path: `/${citySlug}/${slug}/` }]} />
        <PageHero
          kicker={city.name}
          title={`${service.title} in ${city.name}`}
          text={service.body}
          image={service.image.src}
          alt={service.image.alt}
        />
        <article className="wrap prose-site py-12">
          <p>
            {city.intro} This page covers {service.title.toLowerCase()} enquiries for {city.name}. It does not claim a local office in every suburb.
          </p>
          <p>
            Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or <Link href="/get-a-quote/">request a quotation</Link>.
          </p>
        </article>
        <CtaBand />
      </>
    );
  }

  const suburb = getSuburb(citySlug, slug);
  if (!suburb) notFound();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: city.name, path: `/${citySlug}/` },
    { name: suburb.name, path: `/${citySlug}/${suburb.slug}/` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={serviceSchema(`Colorbond fencing ${suburb.name}`, suburb.description, `/${citySlug}/${suburb.slug}/`)} />
      <JsonLd data={faqSchema(suburb.faqs)} />
      <Breadcrumbs items={crumbs} />
      <PageHero kicker={suburb.region} title={suburb.h1} text={suburb.intro} image={images.hero.src} alt={images.hero.alt} />
      <article className="wrap prose-site py-12">
        <h2 className="text-3xl">Colorbond fencing in {suburb.name}</h2>
        <p>
          New Colorbond fencing and replacement boundaries can be quoted for {suburb.name}. Common residential heights include 1.5m, 1.8m and 2.1m, subject to the property and local requirements.
        </p>
        <h2 className="text-3xl">Colorbond gates</h2>
        <p>
          Pedestrian and double gates can be matched to the fence colour, height and profile. Provide the opening width and photographs of the posts.
        </p>
        <h2 className="text-3xl">Fence extensions</h2>
        <p>
          If the existing fence is Colorbond and the posts are suitable, 300mm or 600mm louvre, slat, lattice or sheet extensions may be quoted. Suitability is confirmed from the post profile and fence condition.
        </p>
        <h2 className="text-3xl">Local property considerations</h2>
        <p>{suburb.propertyNotes}</p>
        <p>Nearby suburbs often mentioned with {suburb.name} include {suburb.nearby}.</p>
        <div className="my-6 grid gap-4 md:grid-cols-3">
          <Image src={images.fenceRun.src} alt={images.fenceRun.alt} width={700} height={500} className="h-48 w-full object-cover" />
          <Image src={images.gateSingle.src} alt={images.gateSingle.alt} width={700} height={500} className="h-48 w-full object-cover" />
          <Image src={images.louvre.src} alt={images.louvre.alt} width={700} height={500} className="h-48 w-full object-cover" />
        </div>
        <h2 className="text-3xl">Pricing factors</h2>
        <p>
          Length, height, gates, old-fence removal, access, slope and ground conditions affect the quotation. A project price is prepared from those details.
        </p>
        <h2 className="text-3xl">Service availability</h2>
        <p>
          {suburb.name} is in the current {city.name} service area. Installation is arranged through the approved local network after assessment. Fencing.au does not claim a physical office in {suburb.name}.
        </p>
        <p>
          Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or <Link href="/get-a-quote/">request a quotation</Link>.
        </p>
        <h2 className="text-3xl">Related pages</h2>
        <ul>
          <li><Link href={`/${citySlug}/colorbond-fencing/`}>{city.name} Colorbond fencing</Link></li>
          <li><Link href={`/${citySlug}/colorbond-gates/`}>{city.name} Colorbond gates</Link></li>
          <li><Link href={`/${citySlug}/colorbond-fence-extensions/`}>{city.name} fence extensions</Link></li>
          <li><Link href="/colorbond-fence-prices/">Fence pricing factors</Link></li>
        </ul>
        <h2 className="text-3xl">Nearby service areas</h2>
        <ul>
          {relatedSuburbs(suburb).map((item) => (
            <li key={item.slug}>
              <Link href={`/${citySlug}/${item.slug}/`}>{item.name}</Link>
            </li>
          ))}
        </ul>
        <h2 className="text-3xl">Questions</h2>
        <FaqList faqs={suburb.faqs} />
      </article>
      <CtaBand />
    </>
  );
}
