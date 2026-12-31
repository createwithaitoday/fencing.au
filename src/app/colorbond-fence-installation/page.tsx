import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/ContentPageView";
import { getPage } from "@/data/pages";
import { installationPageVideoIds, videosByIds } from "@/data/videos";
import { metadataFor } from "@/lib/render-page";

export const metadata = metadataFor("/colorbond-fence-installation/");

export default function Page() {
  const page = getPage("/colorbond-fence-installation/");
  if (!page) notFound();
  return (
    <ContentPageView
      page={page}
      videos={videosByIds(installationPageVideoIds)}
      videosHeading="Colorbond fence and gate installation videos"
      videosIntro="These videos show Colorbond fence installation, gate installation and the contents of typical fence and gate kits. Site conditions, access and the agreed specification still decide how a particular job is built."
    />
  );
}
