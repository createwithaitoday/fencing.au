import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { councilIntro, suburbIntro, suburbPropertyNotes } from "@/lib/location-copy";
import {
  getCouncil,
  getSuburbRecord,
  locationDb,
  suburbsForCouncil,
} from "@/lib/locations-db";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

const markets = ["sydney", "melbourne", "brisbane"] as const;

export function generateStaticParams() {
  return [
    ...locationDb.councils.map((council) => ({ market: council.market, slug: council.slug })),
    ...locationDb.suburbs.map((suburb) => ({ market: suburb.market, slug: suburb.slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ market: string; slug: string }> }) {
  const { market, slug } = await params;
  const council = getCouncil(market, slug);
  if (council) {
    return pageMetadata({
      title: `Colorbond Fencing ${council.name}`,
      description: `Colorbond fencing, gates and fence extensions across ${council.name}. Browse every verified suburb and locality.`,
      path: council.seoUrl,
    });
  }
  const suburb = getSuburbRecord(market, slug);
  if (!suburb) return {};
  return pageMetadata({
    title: `Colorbond Fencing ${suburb.name} ${suburb.postcode}`,
    description: `Colorbond fencing, gates and fence extensions for ${suburb.name}, ${suburb.councilName}, ${suburb.state} ${suburb.postcode}.`,
    path: suburb.seoUrl,
    noIndex: suburb.status !== "active",
  });
}

export default async function Page({ params }: { params: Promise<{ market: string; slug: string }> }) {
  const { market, slug } = await params;
  if (!markets.includes(market as (typeof markets)[number])) notFound();

  const council = getCouncil(market, slug);
  if (council) {
    const suburbs = suburbsForCouncil(council.slug);
    const neighbours = locationDb.councils.filter((item) => item.market === council.market && item.slug !== council.slug && item.region === council.region).slice(0, 8);
    const crumbs = [
      { name: "Home", path: "/" },
      { name: "Locations", path: "/locations/" },
      { name: council.name, path: council.seoUrl },
    ];
    return (
      <>
        <JsonLd data={breadcrumbSchema(crumbs)} />
        <Breadcrumbs items={crumbs} />
        <PageHero kicker={council.region} title={`Colorbond fencing in ${council.name}`} text={councilIntro(council)} image={images.hero.src} alt={images.hero.alt} />
        <article className="wrap prose-site page-section">
          <h2>Suburbs and localities</h2>
          <ul className="suburb-list md:grid-cols-3">
            {suburbs.map((suburb) => (
              <li key={suburb.id}><Link href={suburb.seoUrl}>{suburb.name} {suburb.postcode}</Link></li>
            ))}
          </ul>
          <h2>Services</h2>
          <p>New Colorbond fencing, replacement fencing, matching gates and fence extensions can be quoted for properties in {council.name}.</p>
          <h2>Neighbouring councils</h2>
          <ul>
            {neighbours.map((item) => (
              <li key={item.slug}><Link href={item.seoUrl}>{item.name}</Link></li>
            ))}
          </ul>
        </article>
        <CtaBand />
      </>
    );
  }

  const suburb = getSuburbRecord(market, slug);
  if (!suburb) notFound();
  const nearby = suburb.nearby
    .map((name) => locationDb.suburbs.find((item) => item.market === suburb.market && item.name === name))
    .filter(Boolean);
  const faqs = [
    { q: `Can Colorbond fencing be quoted for ${suburb.name}?`, a: suburbIntro(suburb) },
    { q: `Which council covers ${suburb.name}?`, a: `${suburb.name} is in ${suburb.councilName}.` },
  ];
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations/" },
    { name: suburb.councilName, path: `/locations/${suburb.market}/${suburb.councilSlug}/` },
    { name: suburb.name, path: suburb.seoUrl },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={serviceSchema(`Colorbond fencing ${suburb.name}`, suburbIntro(suburb), suburb.seoUrl)} />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs items={crumbs} />
      <PageHero kicker={`${suburb.region} · ${suburb.state} ${suburb.postcode}`} title={`Colorbond fencing in ${suburb.name}`} text={suburbIntro(suburb)} image={images.fenceRun.src} alt={images.fenceRun.alt} />
      <article className="wrap prose-site page-section">
        <h2>Local details</h2>
        <p>{suburb.name} is classified as {suburb.classification} and sits in {suburb.councilName}. Service coverage status: {suburb.status}.</p>
        <h2>Colorbond fencing services</h2>
        <p>New Colorbond fencing and replacement boundaries can be quoted for {suburb.name}. Common residential heights include 1.5m, 1.8m and 2.1m, subject to the property and local requirements.</p>
        <h2>Colorbond gates</h2>
        <p>Pedestrian and double gates can be matched to the fence colour, height and profile.</p>
        <h2>Fence replacement and extensions</h2>
        <p>If the existing fence is Colorbond and the posts are suitable, 300mm or 600mm extensions may be quoted. If the fence has failed, replacement is usually the better option.</p>
        <h2>Local property considerations</h2>
        <p>{suburbPropertyNotes(suburb)}</p>
        <div className="my-6 grid gap-4 md:grid-cols-3">
          <Image src={images.fenceRun.src} alt={`Colorbond fencing example for a ${suburb.name} quotation`} width={700} height={500} className="h-48 w-full object-cover" />
          <Image src={images.gateSingle.src} alt="Colorbond pedestrian gate" width={700} height={500} className="h-48 w-full object-cover" />
          <Image src={images.louvre.src} alt="Colorbond fence with louvre extension" width={700} height={500} className="h-48 w-full object-cover" />
        </div>
        <h2>Nearby suburbs</h2>
        <ul>
          {nearby.map((item) => item ? <li key={item.id}><Link href={item.seoUrl}>{item.name}</Link></li> : null)}
        </ul>
        <p>
          Parent council: <Link href={`/locations/${suburb.market}/${suburb.councilSlug}/`}>{suburb.councilName}</Link>.
          Regional directory: <Link href={`/${suburb.market}/`}>{suburb.market}</Link>.
        </p>
        <p>
          <Link href="/book-site-inspection/">Book a free site inspection</Link> or <Link href="/get-a-quote/">request a quotation</Link>. Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.
        </p>
        <FaqList faqs={faqs} />
      </article>
      <CtaBand />
    </>
  );
}
