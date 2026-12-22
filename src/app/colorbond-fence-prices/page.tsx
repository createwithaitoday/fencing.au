import { metadataFor, renderContentPage } from "@/lib/render-page";

export const metadata = metadataFor("/colorbond-fence-prices/");
export default function Page() {
  return renderContentPage("/colorbond-fence-prices/");
}
