import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-20 bg-[var(--ink)] text-[#f7f5f0]">
      <div className="wrap grid gap-10 py-14 md:grid-cols-4">
        <div>
          <p className="display text-3xl">Fencing.au</p>
          <p className="mt-3 text-sm text-[#d7d2c8]">
            Colorbond fencing, matching gates and fence extensions for Melbourne and Brisbane.
          </p>
          <p className="mt-4">
            <a href={`tel:${site.phoneTel}`}>{site.phoneInternational}</a>
          </p>
        </div>
        <div className="grid gap-2 text-sm">
          <p className="kicker text-[var(--copper)]">Services</p>
          <Link href="/colorbond-fencing/">Colorbond fencing</Link>
          <Link href="/colorbond-gates/">Colorbond gates</Link>
          <Link href="/colorbond-fence-extensions/">Fence extensions</Link>
          <Link href="/get-a-quote/">Get a quote</Link>
        </div>
        <div className="grid gap-2 text-sm">
          <p className="kicker text-[var(--copper)]">Locations</p>
          <Link href="/melbourne/">Melbourne</Link>
          <Link href="/brisbane/">Brisbane</Link>
          <Link href="/knowledge/">Knowledge centre</Link>
          <Link href="/about/">About</Link>
        </div>
        <div className="grid gap-2 text-sm">
          <p className="kicker text-[var(--copper)]">Legal</p>
          <Link href="/privacy-policy/">Privacy policy</Link>
          <Link href="/terms-and-conditions/">Terms and conditions</Link>
          <Link href="/contact/">Contact</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-4 text-xs text-[#d7d2c8]">
          Colorbond is a trademark of BlueScope Steel Limited. Fencing.au is not a BlueScope company.
          Product suitability, height and approvals depend on the individual property.
        </div>
      </div>
    </footer>
  );
}
