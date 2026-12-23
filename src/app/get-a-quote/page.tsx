import { QuoteWizard } from "@/components/QuoteWizard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageEmail } from "@/components/PageEmail";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Get a Quote",
  description: "Request a Colorbond fencing, gate or fence extension quotation for Sydney, Melbourne or Brisbane.",
  path: "/get-a-quote/",
});

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Get a quote", path: "/get-a-quote/" }]} />
      <section className="wrap grid gap-8 py-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="kicker">Quotation</p>
          <h1 className="mt-3 text-5xl">Request a Colorbond quotation</h1>
          <p className="mt-4">
            The form takes a few short steps. Photographs of the fence, posts and access help confirm the right product.
          </p>
          <p className="mt-4">
            Prefer to talk? Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>.
          </p>
          <PageEmail path="/get-a-quote/" />
        </div>
        <QuoteWizard />
      </section>
    </>
  );
}
