import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuoteWizard } from "@/components/QuoteWizard";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Fencing.au on 0421 233 434 or send a Colorbond fencing enquiry.",
  path: "/contact/",
});

export default function Page() {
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
          <p className="mt-4">NSW Fencing Licence: {site.licenceNsw}</p>
          <p className="mt-4">
            Current service areas are Sydney, Melbourne and Brisbane. Fencing.au does not publish a street address or a local office in every suburb.
          </p>
          <p className="mt-4">
            <a href="/book-site-inspection/" className="btn btn-copper">Book a free site inspection</a>
          </p>
        </div>
        <QuoteWizard />
      </section>
    </>
  );
}
