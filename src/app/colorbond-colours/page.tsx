import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ColourChart } from "@/components/ColourChart";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { colourDisclaimer } from "@/data/colours";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Colorbond Colour Chart | Official Fencing Colours",
  description:
    "Browse the Colorbond steel fencing colour chart, including official BlueScope names, supplier terms and common search variations.",
  path: "/colorbond-colours/",
});

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Colorbond colours", path: "/colorbond-colours/" }]} />
      <PageHero
        kicker="Colour chart"
        title="Colorbond fencing colour chart"
        text="Official BlueScope names are shown first. Alternative names, supplier terms, historical names and common search variations are listed on this chart and on each colour page, and are not presented as official colour names."
        image="/images/hero-colorbond-fence.webp"
        alt="Close view of Colorbond fence sheeting"
      />
      <section className="wrap page-section">
        <p>{colourDisclaimer}</p>
        <ColourChart />
      </section>
      <CtaBand title="Book a free site inspection" text="Confirm colour, profile and availability for Melbourne, Brisbane or Sydney." />
    </>
  );
}
