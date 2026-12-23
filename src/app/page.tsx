import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { HeroSlider } from "@/components/HeroSlider";
import { JsonLd } from "@/components/JsonLd";
import { colourDisclaimer, colours } from "@/data/colours";
import { extensionStyles } from "@/data/extensions";
import { gallery, images } from "@/data/images";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Australian Colorbond Fencing, Gates and Fence Extensions | Fencing.au",
  description:
    "Explore Colorbond fencing, custom gates and fence extensions. Request a quotation for supply or installation in Sydney, Melbourne and Brisbane.",
  path: "/",
});

const faqs = [
  {
    q: "What services does Fencing.au provide?",
    a: "Fencing.au specialises in Colorbond fencing, matching Colorbond gates and Colorbond fence extensions. Gates include pedestrian gates, single driveway gates and double driveway gates. Extensions are available in louvre, horizontal slat, lattice and solid sheet.",
  },
  {
    q: "Which areas do you service?",
    a: "Fencing.au currently services Sydney, New South Wales, Melbourne, Victoria and Brisbane, Queensland, including surrounding service areas. Include the suburb with your enquiry so the project can be assessed. Installation is arranged through the local service network.",
  },
  {
    q: "What Colorbond colours are available?",
    a: "Common residential Colorbond colours include Monument, Woodland Grey, Surfmist, Basalt, Dune and Shale Grey, along with other colours in the current range. Screen colours are indicative only. Confirm colour and availability when requesting a quotation.",
  },
  {
    q: "Can I order a matching Colorbond gate?",
    a: "Yes. Pedestrian gates, single driveway gates and double driveway gates can be quoted to match the fence colour, profile and steel frame. A gate can be included with a new fence or requested for an existing boundary.",
  },
  {
    q: "Can I extend an existing Colorbond fence?",
    a: "Often yes, if the existing posts, rails and sheets are suitable. Louvre, horizontal slat, lattice and solid sheet extensions can add height to a compatible Colorbond fence. Suitability is confirmed from photographs and the post profile.",
  },
  {
    q: "What extension heights are available?",
    a: "Fence extensions are available in 300mm and 600mm heights. The right height depends on the existing fence, the required privacy and whether the posts can take the extra load.",
  },
  {
    q: "Can I request supply-only pricing?",
    a: "Yes. Quotations can be prepared for supply-only products, including extension kits, or for supply and installation. The quote form lets you state which option you need.",
  },
  {
    q: "How do I get a quotation?",
    a: "Use the quote form to send the product, suburb, measurements and photographs, or call 0421 233 434. The quotation is prepared from those project details.",
  },
];

const featuredColours = colours.filter((colour) => colour.official).slice(0, 12);

const catalogueCopy: Record<string, { image: string; alt: string; text: string }> = {
  louvre: {
    image: "/images/extension-02.webp",
    alt: "Monument Colorbond fence with louvre extension panels",
    text: "Angled blades add height while leaving some airflow.",
  },
  slat: {
    image: "/images/extension-15.webp",
    alt: "Colorbond fence with horizontal slat extension panels",
    text: "A contemporary horizontal line above the existing sheet.",
  },
  lattice: {
    image: "/images/extension-21.webp",
    alt: "Colorbond fence and pedestrian gate with lattice extension panels",
    text: "An open patterned top that keeps more light through the fence.",
  },
  sheet: {
    image: "/images/extension-17.webp",
    alt: "Tall Monument Colorbond sheet fence beside a contemporary home",
    text: "Matching Colorbond sheet for a fully private extension.",
  },
};

export default function HomePage() {
  return (
    <div className="home">
      <JsonLd data={faqSchema(faqs)} />

      <section className="home-hero">
        <HeroSlider
          slides={[
            { src: images.homeFencing.src, alt: images.homeFencing.alt },
            { src: images.hero.src, alt: images.hero.alt },
            { src: "/images/gallery/colorbond-fence-78.webp", alt: "Pale Eucalypt Colorbond fence above a timber sleeper base" },
            { src: "/images/fence-07.webp", alt: "Cream Colorbond fence along a landscaped residential boundary" },
            { src: images.homeGates.src, alt: images.homeGates.alt },
            { src: images.fenceRun.src, alt: images.fenceRun.alt },
          ]}
        />
        <div className="home-hero-shade" />
        <div className="wrap home-hero-content">
          <p className="home-kicker">Sydney, Melbourne and Brisbane</p>
          <h1>Colorbond Fencing Specialists</h1>
          <div className="home-hero-services">
            <Link href="/colorbond-fencing/">Colorbond Fencing</Link>
            <Link href="/colorbond-gates/">Colorbond Gates</Link>
            <Link href="/colorbond-fence-extensions/">Fence Extensions</Link>
          </div>
          <p className="home-hero-copy">
            Colorbond fencing, matching gates and fence extensions for residential boundaries.
            Request a quotation from the suburb, measurements and photographs.
          </p>
          <p className="home-hero-phone">
            Free measure and quote
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          </p>
          <div className="home-hero-actions">
            <Link href="/book-site-inspection/" className="btn btn-copper">
              Book a free site inspection
            </Link>
            <Link href="/get-a-quote/" className="btn btn-ghost">
              Get free quote
            </Link>
            <Link href="/locations/" className="btn btn-ghost">
              View locations
            </Link>
            <a href={`tel:${site.phoneTel}`} className="btn btn-ghost">
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="home-trust" aria-label="Service highlights">
        <div className="wrap home-trust-grid">
          <p>Quality Colorbond products</p>
          <p>Matching gates and extensions</p>
          <p>Sydney, Melbourne and Brisbane</p>
          <p>Supply and installation enquiries</p>
        </div>
      </section>

      <section className="home-section">
        <div className="wrap">
          <div className="home-section-head">
            <p className="kicker">Services</p>
            <h2>Colorbond fencing, gates and extensions</h2>
          </div>
          <div className="home-services">
            <Link href="/colorbond-fencing/" className="home-service">
              <div className="home-service-media">
                <Image src={images.homeFencing.src} alt={images.homeFencing.alt} fill sizes="(min-width: 900px) 50vw, 100vw" />
              </div>
              <div className="home-service-copy">
                <p className="kicker">01</p>
                <h3>Colorbond fencing</h3>
                <p>New boundary fencing, replacement fencing, colour choices, profiles and heights.</p>
                <span>View fencing</span>
              </div>
            </Link>
            <Link href="/colorbond-gates/" className="home-service home-service-reverse">
              <div className="home-service-media">
                <Image src={images.homeGates.src} alt={images.homeGates.alt} fill sizes="(min-width: 900px) 50vw, 100vw" />
              </div>
              <div className="home-service-copy">
                <p className="kicker">02</p>
                <h3>Colorbond gates</h3>
                <p>Pedestrian gates, single driveway gates and double driveway gates.</p>
                <span>View gates</span>
              </div>
            </Link>
            <Link href="/colorbond-fence-extensions/" className="home-service">
              <div className="home-service-media">
                <Image src={images.homeExtensions.src} alt={images.homeExtensions.alt} fill sizes="(min-width: 900px) 50vw, 100vw" />
              </div>
              <div className="home-service-copy">
                <p className="kicker">03</p>
                <h3>Fence extensions</h3>
                <p>Louvre, horizontal slat, lattice and solid sheet extensions.</p>
                <span>View extensions</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section home-section-muted">
        <div className="wrap">
          <div className="home-section-head">
            <p className="kicker">Extension catalogue</p>
            <h2>Four ways to raise an existing Colorbond fence</h2>
          </div>
          <div className="home-catalogue">
            {extensionStyles.map((style) => {
              const item = catalogueCopy[style.slug];
              return (
                <Link key={style.slug} href={`/colorbond-fence-extensions/${style.slug}/`} className="home-catalogue-card">
                  <div className="home-catalogue-media">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1100px) 25vw, (min-width: 700px) 50vw, 100vw"
                    />
                  </div>
                  <div className="home-catalogue-copy">
                    <h3>{style.name}</h3>
                    <p>{item.text}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-locations">
        <Link href="/sydney/" className="home-location">
          <Image src={images.sydney.src} alt={images.sydney.alt} fill sizes="(min-width: 900px) 33vw, 100vw" />
          <div className="home-location-copy">
            <p className="home-kicker">New South Wales</p>
            <h2>Sydney</h2>
            <p>Colorbond fencing, gates and extensions across Greater Sydney suburbs.</p>
            <span>Explore Sydney</span>
          </div>
        </Link>
        <Link href="/melbourne/" className="home-location">
          <Image src={images.melbourne.src} alt={images.melbourne.alt} fill sizes="(min-width: 900px) 33vw, 100vw" />
          <div className="home-location-copy">
            <p className="home-kicker">Victoria</p>
            <h2>Melbourne</h2>
            <p>Colorbond fencing, gates and extensions throughout Melbourne and surrounding service areas.</p>
            <span>Explore Melbourne</span>
          </div>
        </Link>
        <Link href="/brisbane/" className="home-location">
          <Image src={images.brisbane.src} alt={images.brisbane.alt} fill sizes="(min-width: 900px) 33vw, 100vw" />
          <div className="home-location-copy">
            <p className="home-kicker">Queensland</p>
            <h2>Brisbane</h2>
            <p>Colorbond fencing, gates and extensions throughout Brisbane and surrounding service areas.</p>
            <span>Explore Brisbane</span>
          </div>
        </Link>
      </section>

      <section className="home-section">
        <div className="wrap home-products">
          <div>
            <p className="kicker">Products</p>
            <h2>Colorbond fencing specified for the property</h2>
            <p className="home-lead">
              Fencing.au quotes BlueScope Colorbond fencing, matching gates and extensions. Colour,
              sheet profile and post type are confirmed for each project.
            </p>
            <div className="home-product-photo">
              <Image
                src={images.homeProduct.src}
                alt={images.homeProduct.alt}
                fill
                sizes="(min-width: 980px) 40vw, 100vw"
              />
            </div>
            <ul className="home-product-list">
              <li>
                <strong>Sheet profiles</strong>
                Standard/Trimdek and New Style/Zig Zag.
              </li>
              <li>
                <strong>C-post options</strong>
                Standard and Slimline posts, matched from the existing fence where required.
              </li>
              <li>
                <strong>Extension heights</strong>
                300mm and 600mm louvre, slat, lattice and solid sheet extensions.
              </li>
            </ul>
            <Link href="/colorbond-colours/" className="btn btn-line">
              View colours
            </Link>
          </div>
          <div>
            <div className="home-swatches">
              {featuredColours.map((colour) => (
                <div key={colour.name} className="home-swatch">
                  <span style={{ background: colour.hex }} />
                  <p>{colour.name}</p>
                </div>
              ))}
            </div>
            <p className="home-disclaimer">{colourDisclaimer}</p>
          </div>
        </div>
      </section>

      <section className="home-section home-section-muted" id="gallery">
        <div className="wrap">
          <div className="home-section-head">
            <p className="kicker">Gallery</p>
            <h2>Completed residential fencing, gates and extensions</h2>
          </div>
          <div className="home-gallery">
            {gallery.map((item, index) => (
              <figure key={`${item.src}-${index}`} className={index === 0 || index === 7 ? "home-gallery-wide" : undefined}>
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 900px) 33vw, 100vw" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="wrap">
          <div className="home-section-head">
            <p className="kicker">How it works</p>
            <h2>From product choice to installation</h2>
          </div>
          <ol className="home-steps">
            <li>
              <span>01</span>
              <h3>Choose your product</h3>
              <p>Fencing, gates, extensions or a combined package.</p>
            </li>
            <li>
              <span>02</span>
              <h3>Send your suburb, measurements and photographs</h3>
              <p>These details let the project be assessed accurately.</p>
            </li>
            <li>
              <span>03</span>
              <h3>Receive your quotation</h3>
              <p>The price is prepared from the project, not a generic rate.</p>
            </li>
            <li>
              <span>04</span>
              <h3>Installation is arranged through the local service network</h3>
              <p>Suitable work is allocated once the quotation is accepted.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="home-section home-faq">
        <div className="wrap home-faq-grid">
          <div>
            <p className="kicker">FAQ</p>
            <h2>Answers before you request a quote</h2>
            <p className="home-lead">
              Practical information on services, colours, gates, extensions and quotations.
            </p>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="home-close">
        <Image src="/images/fence-07.webp" alt="Completed cream Colorbond fence along a landscaped residential boundary" fill sizes="100vw" className="home-close-image" />
        <div className="home-close-shade" />
        <div className="wrap home-close-content">
          <h2>Let&apos;s get your fencing project started.</h2>
          <p>Tell us what you need, where the project is located and your preferred fencing style.</p>
          <div className="home-hero-actions">
            <Link href="/book-site-inspection/" className="btn btn-copper">
              Book a free site inspection
            </Link>
            <a href={`tel:${site.phoneTel}`} className="btn btn-ghost">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
