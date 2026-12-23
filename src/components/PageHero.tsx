import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function PageHero({
  kicker,
  title,
  text,
  image,
  alt,
}: {
  kicker: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="border-b border-[var(--line)]">
      <div className="wrap grid gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
        <div>
          <p className="kicker">{kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--ink-soft)]">{text}</p>
          <div className="page-hero-actions mt-6 flex flex-wrap gap-3">
            <Link href="/book-site-inspection/" className="btn btn-copper">
              Book a free site inspection
            </Link>
            <Link href="/get-a-quote/" className="btn btn-line">
              Get a Quote
            </Link>
            <a href={`tel:${site.phoneTel}`} className="btn btn-line">
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="relative min-h-[280px] overflow-hidden bg-[var(--stone-deep)]">
          <Image src={image} alt={alt} width={1200} height={900} className="h-full w-full object-cover" priority />
        </div>
      </div>
    </section>
  );
}
