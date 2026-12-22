import { metadataFor, renderContentPage } from "@/lib/render-page";

export const metadata = metadataFor("/colorbond-fencing/");
export default function Page() {
  return renderContentPage("/colorbond-fencing/");
}
