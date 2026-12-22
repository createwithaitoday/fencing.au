import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { extensionStyles } from "@/data/extensions";
import { images } from "@/data/images";
import { cities } from "@/data/locations";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Australian Colorbond Fencing, Gates and Fence Extensions | Fencing.au",
  description:
    "Explore Colorbond fencing, custom gates and fence extensions. Request a quotation for supply or installation in Melbourne and Brisbane.",
  path: "/",
});

const faqs = [
  {
    q: "What does Fencing.au specialise in?",
    a: "Colorbond fencing, Colorbond gates and Colorbond fence extensions.",
  },
  {
    q: "Which cities are currently served?",
    a: "Melbourne and Brisbane. Other cities are planned and are not published as active service areas yet.",
  },
  {
    q: "Can an existing Colorbond fence be made higher?",
    a: "Often yes, with a 300mm or 600mm louvre, slat, lattice or sheet extension, if the posts and fence are suitable.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <section className="border-b border-[var(--line)]">
        <div className="wrap grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="kicker">Melbourne and Brisbane</p>
            <h1 className="mt-4 max-w-3xl text-5xl md:text-7xl">
              Australian Colorbond Fencing, Gates & Fence Extensions
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[var(--ink-soft)]">
              Explore premium Colorbond fencing, custom gates and innovative fence extension solutions.
              Request a quotation for supply or installation through our local service network.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/get-a-quote/" className="btn btn-copper">
                Get a Quote
              </Link>
              <a href={`tel:${site.phoneTel}`} className="btn btn-line">
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="grid gap-3">
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              width={1400}
              height={1000}
              priority
              className="h-[420px] w-full object-cover"
            />
            <div className="grid grid-cols-3 gap-3">
              <Image src={images.louvre.src} alt={images.louvre.alt} width={400} height={280} className="h-28 w-full object-cover" />
              <Image src={images.gateSingle.src} alt={images.gateSingle.alt} width={400} height={280} className="h-28 w-full object-cover" />
              <Image src={images.slat.src} alt={images.slat.alt} width={400} height={280} className="h-28 w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-6 py-16 md:grid-cols-3">
        {[
          { href: "/colorbond-fencing/", num: "01", title: "Colorbond fencing", text: "New boundaries, replacement fences, colours, profiles and heights.", image: images.fenceRun },
          { href: "/colorbond-gates/", num: "02", title: "Colorbond gates", text: "Pedestrian, single and double gates matched to the fence.", image: images.gateDouble },
          { href: "/colorbond-fence-extensions/", num: "03", title: "Fence extensions", text: "Louvre, slat, lattice and sheet extensions in 300mm or 600mm.", image: images.lattice },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="border border-[var(--line)] bg-[var(--paper)] no-underline">
            <Image src={item.image.src} alt={item.image.alt} width={800} height={560} className="h-52 w-full object-cover" />
            <div className="p-5">
              <p className="kicker">{item.num}</p>
              <h2 className="mt-2 text-3xl">{item.title}</h2>
              <p className="mt-2 text-[var(--ink-soft)]">{item.text}</p>
            </div>
          </Link>
        ))}
      </section>

      <section className="bg-[var(--stone-deep)] py-16">
        <div className="wrap">
          <p className="kicker">Extension designs</p>
          <h2 className="mt-2 text-4xl">Compare the four extension types</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {extensionStyles.map((style) => (
              <Link key={style.slug} href={`/colorbond-fence-extensions/${style.slug}/`} className="bg-[var(--paper)] no-underline">
                <Image src={style.image} alt={style.alt} width={700} height={500} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <h3 className="text-2xl">{style.name}</h3>
                  <p className="mt-2 text-sm text-[var(--ink-soft)]">{style.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 py-16 lg:grid-cols-2">
        <div>
          <p className="kicker">Melbourne</p>
          <h2 className="mt-2 text-4xl">{cities.melbourne.h1}</h2>
          <p className="mt-4">{cities.melbourne.intro}</p>
          <Link href="/melbourne/" className="btn btn-line mt-6">
            Melbourne service area
          </Link>
        </div>
        <div>
          <p className="kicker">Brisbane</p>
          <h2 className="mt-2 text-4xl">{cities.brisbane.h1}</h2>
          <p className="mt-4">{cities.brisbane.intro}</p>
          <Link href="/brisbane/" className="btn btn-line mt-6">
            Brisbane service area
          </Link>
        </div>
      </section>

      <section className="wrap py-8">
        <p className="kicker">How it works</p>
        <h2 className="mt-2 text-4xl">From enquiry to installation</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-4">
          {[
            ["1", "Choose the product", "Fencing, gates, extensions or a combined package."],
            ["2", "Send the details", "Suburb, measurements, colour and photographs."],
            ["3", "Receive a quotation", "The price is prepared from the project, not a generic rate."],
            ["4", "Installation is arranged", "Suitable work is allocated through the local service network."],
          ].map(([num, title, text]) => (
            <li key={num} className="border-t border-[var(--ink)] pt-4">
              <p className="kicker">{num}</p>
              <h3 className="mt-2 text-2xl">{title}</h3>
              <p className="mt-2 text-[var(--ink-soft)]">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap py-16">
        <p className="kicker">Knowledge centre</p>
        <h2 className="mt-2 text-4xl">Clear answers before you request a quote</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <Link href="/knowledge/what-is-colorbond-fencing/">What is Colorbond fencing?</Link>
          <Link href="/knowledge/extend-existing-colorbond-fence/">Can you extend an existing Colorbond fence?</Link>
          <Link href="/knowledge/identify-c-post-profile/">How do you identify a C-post profile?</Link>
          <Link href="/knowledge/300mm-or-600mm-extensions/">What is the difference between 300mm and 600mm extensions?</Link>
        </div>
      </section>

      <section className="wrap pb-16">
        <h2 className="text-4xl">Frequently asked questions</h2>
        <FaqList faqs={faqs} />
      </section>
      <CtaBand />
    </>
  );
}
