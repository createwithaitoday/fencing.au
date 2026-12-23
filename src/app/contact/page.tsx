import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuickContactForm } from "@/components/QuickContactForm";
import { QuoteWizard } from "@/components/QuoteWizard";
import { licenceText, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Fencing.au on 0421 233 434, send a quick enquiry, or complete a detailed Colorbond fencing contact form.",
  path: "/contact/",
});

export default async function Page({ searchParams }: { searchParams: Promise<{ mode?: string }> }) {
  const { mode = "quick" } = await searchParams;
  const detailed = mode === "detailed";

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }]} />
      <section className="wrap grid gap-8 py-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="kicker">Contact</p>
          <h1 className="mt-3 text-5xl">Talk to Fencing.au</h1>
          <p className="mt-4">
            Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or {site.phoneInternational}.
          </p>
          {site.emails.map((email) => (
            <p key={email.address} className="mt-2">
              {email.label}: <a href={`mailto:${email.address}`}>{email.address}</a>
            </p>
          ))}
          <p className="mt-4">{licenceText()}</p>
          <p className="mt-4">
            Current service areas are Sydney, Melbourne and Brisbane. Fencing.au does not publish a street address or a local office in every suburb.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact/?mode=quick" className={`btn ${detailed ? "btn-line" : "btn-copper"}`}>
              Quick Contact
            </Link>
            <Link href="/contact/?mode=detailed" className={`btn ${detailed ? "btn-copper" : "btn-line"}`}>
              Detailed Contact
            </Link>
            <a href="/book-site-inspection/" className="btn btn-line">Book a free site inspection</a>
          </div>
        </div>
        {detailed ? <QuoteWizard /> : <QuickContactForm />}
      </section>
    </>
  );
}
