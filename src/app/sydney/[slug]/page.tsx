import { CitySlugPage, citySlugMetadata, citySlugParams } from "@/lib/city-slug";

export function generateStaticParams() {
  return citySlugParams("sydney");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return citySlugMetadata("sydney", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CitySlugPage citySlug="sydney" slug={slug} />;
}
