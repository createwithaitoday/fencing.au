import { metadataFor, renderContentPage } from "@/lib/render-page";

export const metadata = metadataFor("/about/");
export default function Page() {
  return renderContentPage("/about/");
}
