import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageEmail } from "@/components/PageEmail";
import { PageHero } from "@/components/PageHero";
import { extensionFacts, extensionStyles, postProfiles } from "@/data/extensions";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Colorbond Fence Extensions",
  description: "Add 300mm or 600mm to a suitable existing Colorbond fence with louvre, slat, lattice or sheet extensions.",
  path: "/colorbond-fence-extensions/",
  image: "/images/hero/louvre-extension.webp",
});

const faqs = [
  { q: "What is a Colorbond fence extension?", a: "It is a kit that adds height to a suitable existing Colorbond fence. The post extension slots over a compatible existing C-post, so the fence usually does not need to be pulled apart." },
  { q: "Will an extension fit every existing fence?", a: "No. The post profile, rails, sheet profile and fence condition must be suitable. Extra height can also increase wind load." },
  { q: "What heights are available?", a: "Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm. A 420mm panel is no longer sold." },
  { q: "Can I buy a DIY kit?", a: "Yes. Supply-only kits and supply-and-installation quotations can both be requested." },
];

export default function Page() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Fence extensions", path: "/colorbond-fence-extensions/" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs items={crumbs} />
      <PageHero
        kicker="Fence extensions"
        title="Colorbond fence extensions for extra height and privacy"
        text="A 300mm or 600mm extension can add privacy to a suitable existing Colorbond fence. The post extension is made to fit over a compatible C-post. Suitability is confirmed from the post profile, rails, sheets and fence condition."
        image="/images/hero/louvre-extension.webp"
        alt="Colorbond fence with louvre extension panels along a paved residential path"
      />
      <div className="wrap pt-6">
        <PageEmail path="/colorbond-fence-extensions/" />
      </div>
      <section className="wrap page-section">
        <h2 className="text-4xl">Four extension designs</h2>
        <div className="home-catalogue mt-8">
          {extensionStyles.map((style) => (
            <Link key={style.slug} href={`/colorbond-fence-extensions/${style.slug}/`} className="home-catalogue-card">
              <div className="home-catalogue-media">
                <Image src={style.image} alt={style.alt} fill sizes="(min-width: 1100px) 25vw, 50vw" />
              </div>
              <div className="home-catalogue-copy">
                <h3>{style.name}</h3>
                <p>{style.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-section home-section-muted">
        <div className="wrap prose-site">
          <h2>How the extension attaches</h2>
          <p>{extensionFacts.fitNote}</p>
          <p>One kit covers one panel. Standard panel length is {extensionFacts.standardLength}. Extended panel length is {extensionFacts.extendedLength}. Shorter bays are cut down.</p>
          <div className="my-6 grid gap-4 md:grid-cols-2">
            <Image src="/images/extension-01.webp" alt="Colorbond fence extension post join detail" width={900} height={640} className="h-72 w-full object-cover" />
            <Image src="/images/slat-extension-catalogue.webp" alt="Installed Colorbond fence with horizontal slat extension" width={900} height={640} className="h-72 w-full object-cover" />
          </div>
          <h2>Heights, lengths and kit contents</h2>
          <table className="site-table">
            <tbody>
              <tr><th>Heights</th><td>300mm and 600mm</td></tr>
              <tr><th>Panel length</th><td>Approximately 2.36m standard, or 3.1m extended</td></tr>
              <tr><th>Kit contents</th><td>{extensionFacts.kitContents}</td></tr>
              <tr><th>Sheet profiles</th><td>Standard/Trimdek or New Style/Zig Zag for sheet extensions</td></tr>
            </tbody>
          </table>
          <h2>Post profiles</h2>
          <p>The extension post must match the existing C-post. Common profiles include {postProfiles.slice(0, 8).join(", ")}.</p>
          <h2>When an existing fence may not be suitable</h2>
          <p>Loose posts, rust at ground level, cracked footings, a leaning fence or an unknown post profile can make an extension unsuitable. In those cases, repair or replacement is usually the better option.</p>
          <div className="my-6 grid gap-4 md:grid-cols-3">
            <Image src="/images/extension-18.webp" alt="Colorbond fence with solid sheet height extension" width={700} height={500} className="h-48 w-full object-cover" />
            <Image src="/images/extension-20.webp" alt="Colorbond fence with lattice extension" width={700} height={500} className="h-48 w-full object-cover" />
            <Image src="/images/extension-21.webp" alt="Colorbond gate with lattice extension" width={700} height={500} className="h-48 w-full object-cover" />
          </div>
          <h2>Related extension pages</h2>
          <ul>
            <li><Link href="/colorbond-fence-extensions/300mm/">300mm extensions</Link></li>
            <li><Link href="/colorbond-fence-extensions/600mm/">600mm extensions</Link></li>
            <li><Link href="/colorbond-fence-extensions/installation/">Installation</Link></li>
            <li><Link href="/colorbond-fence-extensions/diy-kits/">DIY kits</Link></li>
            <li><Link href="/colorbond-fence-extensions/post-profiles/">Post profiles</Link></li>
            <li><Link href="/colorbond-fence-extensions/colours/">Extension colours</Link></li>
            <li><Link href="/colorbond-fence-extensions/compatibility/">Compatibility</Link></li>
            <li><Link href="/colorbond-fence-extensions/pricing/">Pricing</Link></li>
            <li><Link href="/colorbond-fence-extensions/faqs/">FAQs</Link></li>
            <li><Link href="/gallery/">Gallery</Link></li>
            <li><Link href="/locations/">Locations</Link></li>
          </ul>
          <FaqList faqs={faqs} />
        </div>
      </section>
      <CtaBand title="Request an extension quotation" text="Select the style, height, panel count and post profile, and upload photographs of the existing fence." />
    </>
  );
}
