import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "Terms for using the Fencing.au website and requesting a quotation.",
  path: "/terms-and-conditions/",
});

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Terms and conditions", path: "/terms-and-conditions/" }]} />
      <article className="wrap prose-site py-10">
        <h1 className="text-5xl">Terms and conditions</h1>
        <p>Website information is general. A quotation is required for a specific project. Product suitability, fence height and approvals depend on the property.</p>
        <p>Extension kits and installation are offered only where the existing fence is suitable. Photographs and measurements help that assessment, and a site inspection may still be required.</p>
        <p>Colorbond is a trademark of BlueScope Steel Limited. Fencing.au is not a BlueScope company.</p>
      </article>
    </>
  );
}
