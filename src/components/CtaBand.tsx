import Link from "next/link";
import { site } from "@/data/site";

export function CtaBand({
  title = "Request a Colorbond quotation",
  text = "Tell us the suburb, product and measurements. Photographs help confirm fence condition, post profile and access.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-[var(--ink)] text-[#f7f5f0]">
      <div className="wrap grid gap-6 py-14 md:grid-cols-[1.4fr_auto] md:items-end">
        <div>
          <p className="kicker text-[var(--copper)]">Next step</p>
          <h2 className="mt-2 text-4xl">{title}</h2>
          <p className="mt-3 max-w-2xl text-[#d7d2c8]">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/book-site-inspection/" className="btn btn-copper">
            Book a free site inspection
          </Link>
          <Link href="/get-a-quote/" className="btn btn-ghost">
            Get a Quote
          </Link>
          <a href={`tel:${site.phoneTel}`} className="btn btn-ghost">
            Call {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
