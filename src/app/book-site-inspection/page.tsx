import { BookingWizard } from "@/components/BookingWizard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageEmail } from "@/components/PageEmail";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Free Site Inspection",
  description: "Book a free Colorbond fencing site inspection for Sydney, Melbourne or Brisbane.",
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
          <p className="mt-4">Choose a Sydney, Melbourne or Brisbane appointment. The inspection is free and does not automatically constitute a formal quotation or guarantee of installation availability.</p>
          <p className="mt-4">Prefer to talk? Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.</p>
          <PageEmail path="/book-site-inspection/" />
        </div>
        <BookingWizard />
      </section>
    </>
  );
}
