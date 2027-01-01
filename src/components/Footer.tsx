import Image from "next/image";
import Link from "next/link";
import { abnText, licenceText, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-grid">
        <div>
          <Link href="/" className="site-footer-brand">
            <Image src="/brand/logo.png" alt="" width={64} height={64} />
            <span>Fencing.au</span>
          </Link>
          <p className="site-footer-copy">
            Australian Colorbond fencing, matching gates and fence extensions for Melbourne, Brisbane and Sydney.
          </p>
          <p className="site-footer-phone">
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          </p>
          {site.emails.slice(0, 6).map((email) => (
            <p key={email.address} className="site-footer-phone">
              <a href={`mailto:${email.address}`}>{email.address}</a>
            </p>
          ))}
          <p className="site-footer-copy">Jye Fulton</p>
          <p className="site-footer-copy">{licenceText()}</p>
          <p className="site-footer-copy">{abnText()}</p>
          <nav className="site-footer-social" aria-label="Social">
            {site.social.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="site-footer-col">
          <p className="kicker">Services</p>
          <Link href="/colorbond-fencing/">Colorbond fencing</Link>
          <Link href="/colorbond-gates/">Colorbond gates</Link>
          <Link href="/colorbond-fence-extensions/">Fence extensions</Link>
          <Link href="/colorbond-colours/">Colour chart</Link>
          <Link href="/gallery/">Gallery</Link>
          <Link href="/videos/">Videos</Link>
          <Link href="/book-site-inspection/">Book a free site inspection</Link>
        </div>
        <div className="site-footer-col">
          <p className="kicker">Locations</p>
          <Link href="/locations/">All locations</Link>
          <Link href="/melbourne/">Melbourne</Link>
          <Link href="/brisbane/">Brisbane</Link>
          <Link href="/sydney/">Sydney</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/?mode=quick">Quick contact</Link>
          <Link href="/contact/?mode=detailed">Detailed contact</Link>
          <Link href="/knowledge/">Knowledge centre</Link>
        </div>
        <div className="site-footer-col">
          <p className="kicker">Legal</p>
          <Link href="/privacy-policy/">Privacy policy</Link>
          <Link href="/terms-and-conditions/">Terms and conditions</Link>
          <Link href="/search/">Search</Link>
        </div>
      </div>
      <div className="site-footer-legal">
        <div className="wrap">
          Colorbond is a trademark of BlueScope Steel Limited. Fencing.au is not a BlueScope company.
          {licenceText()}. Product suitability, height and approvals depend on the individual property.
        </div>
      </div>
    </footer>
  );
}
