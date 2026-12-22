import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/ContentPageView";
import { getPage } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

export function metadataFor(path: string) {
  const page = getPage(path);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: page.path,
    image: page.image,
  });
}

export function renderContentPage(path: string) {
  const page = getPage(path);
  if (!page) notFound();
  return <ContentPageView page={page} />;
}
