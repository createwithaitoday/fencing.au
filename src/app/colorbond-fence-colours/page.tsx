import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { colourDisclaimer, colours } from "@/data/colours";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Colorbond Fence Colours",
  description:
    "Common Colorbond fence colours including Monument, Woodland Grey, Surfmist and Basalt. Confirm the current range when requesting a quotation.",
  path: "/colorbond-fence-colours/",
});

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Colorbond fence colours", path: "/colorbond-fence-colours/" }]} />
      <PageHero
        kicker="Colours"
        title="Colorbond fence colours for sheets, frames and extensions"
        text="Colorbond fencing is available in a range of steel colours. Popular residential choices include Monument, Woodland Grey, Surfmist, Basalt, Dune and Shale Grey."
        image="/images/hero-colorbond-fence.webp"
        alt="Close view of Colorbond fence sheeting"
      />
      <section className="wrap py-12">
        <p>{colourDisclaimer}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {colours.map((colour) => (
            <article key={colour.name} className="border border-[var(--line)] bg-[var(--paper)] p-4">
              <h2 className="text-2xl">{colour.name}</h2>
              <p className="mt-2 text-[var(--ink-soft)]">{colour.note}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
