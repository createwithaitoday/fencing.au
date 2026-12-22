import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Fencing.au handles enquiry details, photographs and analytics.",
  path: "/privacy-policy/",
});

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy policy", path: "/privacy-policy/" }]} />
      <article className="wrap prose-site py-10">
        <h1 className="text-5xl">Privacy policy</h1>
        <p>Fencing.au collects the details you submit in a quotation or contact enquiry, including name, phone, email, address, project information and photographs.</p>
        <p>Those details are used to prepare a quotation, contact you about the enquiry and arrange suitable installation work. They are not published.</p>
        <p>Analytics and advertising tags are loaded only when the relevant measurement IDs are configured. You can contact us on 0421 233 434 about an enquiry.</p>
      </article>
    </>
  );
}
