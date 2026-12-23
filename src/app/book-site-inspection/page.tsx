import { BookingWizard } from "@/components/BookingWizard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageEmail } from "@/components/PageEmail";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Free Site Inspection",
  description: "Request a free Colorbond fencing site inspection for Melbourne, Brisbane or Sydney. Choose preferred days; visits are arranged for the next available attendance.",
  path: "/book-site-inspection/",
});

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Book a free site inspection", path: "/book-site-inspection/" }]} />
      <section className="wrap page-section grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="kicker">Free site inspection</p>
          <h1 className="mt-3 text-5xl">Book a free site inspection</h1>
          <p className="mt-4">Request a free site inspection for Melbourne, Brisbane or Sydney. Select the days that suit you. Inspections are complimentary, and set appointment times are not offered. We attend at the next available opportunity. A site inspection does not automatically constitute a formal quotation or guarantee installation availability.</p>
          <p className="mt-4">Prefer to talk? Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.</p>
          <PageEmail path="/book-site-inspection/" />
        </div>
        <BookingWizard />
      </section>
    </>
  );
}
