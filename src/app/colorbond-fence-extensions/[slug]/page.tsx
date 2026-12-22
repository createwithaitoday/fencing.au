import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { extensionFacts, extensionStyles, postProfiles } from "@/data/extensions";
import { pageMetadata } from "@/lib/seo";

const extras: Record<string, { title: string; h1: string; text: string; image: string; alt: string }> = {
  "300mm": {
    title: "300mm Colorbond Fence Extensions",
    h1: "300mm Colorbond fence extensions",
    text: "A 300mm extension adds a modest increase in height. It is often chosen where a small privacy gain is enough and the existing fence can take the extra load.",
    image: "/images/extension-02.webp",
    alt: "Colorbond fence with extension panels",
  },
  "600mm": {
    title: "600mm Colorbond Fence Extensions",
    h1: "600mm Colorbond fence extensions",
    text: "A 600mm extension adds more privacy than a 300mm panel. The existing fence, posts and local height rules need to be checked before this height is specified.",
    image: "/images/extension-18.webp",
    alt: "Colorbond fence with additional height",
  },
  "diy-kits": {
    title: "DIY Colorbond Fence Extension Kits",
    h1: "DIY Colorbond fence extension kits",
    text: "Supply-only kits are available for louvre, slat, lattice and sheet extensions. One kit covers one panel. The post profile, colour and length must be matched before ordering.",
    image: "/images/extension-01.webp",
    alt: "Colorbond fence extension post join",
  },
  installation: {
    title: "Colorbond Fence Extension Installation",
    h1: "Colorbond fence extension installation",
    text: "Installation fits the post extensions over compatible existing posts, then the rail and insert. The fence usually does not need to be pulled apart, provided the existing structure is suitable.",
    image: "/images/extension-15.webp",
    alt: "Installed Colorbond fence extension",
  },
  "post-profiles": {
    title: "Identify a Colorbond C-Post Profile",
    h1: "How to identify an existing Colorbond C-post profile",
    text: "The extension post must match the existing C-post. Look at the top of the post and compare the shape. If you are unsure, upload a close photograph and the profile can be matched.",
    image: "/images/hero-colorbond-fence.webp",
    alt: "Colorbond fence post and sheet detail",
  },
  "gate-extensions": {
    title: "Colorbond Gate Extensions",
    h1: "Colorbond gate toppers and gate extensions",
    text: "Gate extensions use the same approach as fence extensions: the topper sits on a suitable existing gate. Suitability depends on the gate frame, posts and condition.",
    image: "/images/gate-04.webp",
    alt: "Colorbond gate with lattice top",
  },
};

export function generateStaticParams() {
  return [
    ...extensionStyles.map((style) => ({ slug: style.slug })),
    ...Object.keys(extras).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const style = extensionStyles.find((item) => item.slug === slug);
  const extra = extras[slug];
  if (!style && !extra) return {};
  return pageMetadata({
    title: style ? `${style.name} Fence Extensions` : extra.title,
    description: style ? style.summary : extra.text,
    path: `/colorbond-fence-extensions/${slug}/`,
    image: style?.image || extra.image,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const style = extensionStyles.find((item) => item.slug === slug);
  const extra = extras[slug];
  if (!style && !extra) notFound();

  const title = style ? `${style.name} fence extensions` : extra.h1;
  const text = style ? style.summary : extra.text;
  const image = style?.image || extra.image;
  const alt = style?.alt || extra.alt;

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Fence extensions", path: "/colorbond-fence-extensions/" },
          { name: title, path: `/colorbond-fence-extensions/${slug}/` },
        ]}
      />
      <PageHero kicker="Fence extensions" title={title} text={text} image={image} alt={alt} />
      <article className="wrap prose-site py-12">
        {style ? (
          <>
            <h2 className="text-3xl">300mm and 600mm options</h2>
            <p>
              {style.name} extensions are available in 300mm and 600mm heights. Current supply-only catalogue
              starting prices are from ${style.from300} for 300mm and from ${style.from600} for 600mm.
            </p>
            <p>{extensionFacts.priceNote}</p>
            <div className="my-6 grid gap-4 md:grid-cols-2">
              <Image src={style.image} alt={style.alt} width={900} height={640} className="h-72 w-full object-cover" />
              <Image src="/images/extension-01.webp" alt="Extension post join detail" width={900} height={640} className="h-72 w-full object-cover" />
            </div>
          </>
        ) : null}
        <h2 className="text-3xl">Panel length, posts and compatibility</h2>
        <p>
          Standard panel length is {extensionFacts.standardLength}. Extended panel length is {extensionFacts.extendedLength}.
          {extensionFacts.kitContents}
        </p>
        <p>{extensionFacts.fitNote}</p>
        {slug === "post-profiles" ? (
          <ul>
            {postProfiles.map((profile) => (
              <li key={profile}>{profile}</li>
            ))}
          </ul>
        ) : null}
        <h2 className="text-3xl">Related extension pages</h2>
        <ul>
          <li><Link href="/colorbond-fence-extensions/louvre/">Louvre extensions</Link></li>
          <li><Link href="/colorbond-fence-extensions/slat/">Horizontal slat extensions</Link></li>
          <li><Link href="/colorbond-fence-extensions/lattice/">Lattice extensions</Link></li>
          <li><Link href="/colorbond-fence-extensions/sheet/">Solid sheet extensions</Link></li>
          <li><Link href="/colorbond-fence-extensions/diy-kits/">DIY kits</Link></li>
          <li><Link href="/colorbond-fence-extensions/installation/">Installation</Link></li>
        </ul>
        <FaqList
          faqs={[
            {
              q: "Will this extension fit every existing Colorbond fence?",
              a: "No. The post profile, rails, sheet profile and fence condition must be suitable.",
            },
            {
              q: "Can I request supply-only pricing?",
              a: "Yes. The quotation form can request supply-only or supply and installation.",
            },
          ]}
        />
      </article>
      <CtaBand title="Request an extension quotation" text="Select the style, height, panel count and post profile, and upload photographs of the existing fence." />
    </>
  );
}
