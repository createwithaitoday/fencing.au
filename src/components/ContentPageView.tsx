import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageEmail } from "@/components/PageEmail";
import { PageHero } from "@/components/PageHero";
import { VideoGrid } from "@/components/YoutubeEmbed";
import type { ContentPage } from "@/data/pages";
import type { YoutubeVideo } from "@/data/videos";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export function ContentPageView({
  page,
  videos,
  videosHeading,
  videosIntro,
}: {
  page: ContentPage;
  videos?: YoutubeVideo[];
  videosHeading?: string;
  videosIntro?: string;
}) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: page.h1, path: page.path },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={serviceSchema(page.h1, page.description, page.path)} />
      <JsonLd data={faqSchema(page.faqs)} />
      <Breadcrumbs items={crumbs} />
      <PageHero kicker={page.kicker} title={page.h1} text={page.answer} image={page.image} alt={page.alt} />
      <div className="wrap pt-6">
        <PageEmail path={page.path} />
      </div>
      <article className="wrap prose-site py-12">
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-3xl">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        {videos?.length ? (
          <section>
            <h2 className="text-3xl">{videosHeading || "Installation videos"}</h2>
            {videosIntro ? <p>{videosIntro}</p> : null}
            <VideoGrid videos={videos} />
            <p>
              <Link href="/videos/">See all Colorbond fencing videos</Link>
            </p>
          </section>
        ) : null}
        <h2 className="text-3xl">Related pages</h2>
        <ul>
          {page.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <h2 className="text-3xl">Questions</h2>
        <FaqList faqs={page.faqs} />
      </article>
      <CtaBand />
    </>
  );
}
