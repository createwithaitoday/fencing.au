import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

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
            Australian Colorbond fencing, matching gates and fence extensions for Sydney, Melbourne and Brisbane.
          </p>
          <p className="site-footer-phone">
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          </p>
        </div>
        <div className="site-footer-col">
          <p className="kicker">Services</p>
          <Link href="/colorbond-fencing/">Colorbond fencing</Link>
          <Link href="/colorbond-gates/">Colorbond gates</Link>
          <Link href="/colorbond-fence-extensions/">Fence extensions</Link>
          <Link href="/get-a-quote/">Get a quote</Link>
        </div>
        <div className="site-footer-col">
          <p className="kicker">Locations</p>
          <Link href="/locations/">All locations</Link>
          <Link href="/sydney/">Sydney</Link>
          <Link href="/melbourne/">Melbourne</Link>
          <Link href="/brisbane/">Brisbane</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
        </div>
        <div className="site-footer-col">
          <p className="kicker">Legal</p>
          <Link href="/privacy-policy/">Privacy policy</Link>
          <Link href="/terms-and-conditions/">Terms and conditions</Link>
          <Link href="/knowledge/">Knowledge centre</Link>
        </div>
      </div>
      <div className="site-footer-legal">
        <div className="wrap">
          Colorbond is a trademark of BlueScope Steel Limited. Fencing.au is not a BlueScope company.
          Product suitability, height and approvals depend on the individual property.
        </div>
      </div>
    </footer>
  );
}
