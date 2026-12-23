import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Colorbond Fencing Gallery",
  description: "Browse genuine Colorbond fencing, gate and fence extension photographs from completed residential projects.",
  path: "/gallery/",
  image: "/images/gallery/colorbond-fence-78.webp",
});

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery/" }]} />
      <PageHero
        kicker="Gallery"
        title="Colorbond fencing gallery"
        text="These photographs show Colorbond fencing, gates and extensions. Filter by category to compare colours, side fences and completed residential work."
        image="/images/gallery/colorbond-fence-78.webp"
        alt="Completed Colorbond fence on a residential boundary"
      />
      <section className="wrap page-section">
        <GalleryGrid />
      </section>
      <CtaBand />
    </>
  );
}
