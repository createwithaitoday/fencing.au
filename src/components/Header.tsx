"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SearchMegaMenu } from "@/components/SearchMegaMenu";
import { abnText, licenceText, site } from "@/data/site";

const fencingLinks = [
  ["Colorbond fencing", "/colorbond-fencing/"],
  ["Installation", "/colorbond-fence-installation/"],
  ["Replacement", "/colorbond-fence-replacement/"],
  ["Prices", "/colorbond-fence-prices/"],
  ["Colours", "/colorbond-colours/"],
];

const gateLinks = [
  ["Colorbond gates", "/colorbond-gates/"],
  ["Pedestrian gates", "/colorbond-gates/pedestrian/"],
  ["Double gates", "/colorbond-gates/double/"],
  ["Gate prices", "/colorbond-gates/prices/"],
];

const extensionLinks = [
  ["Fence extensions", "/colorbond-fence-extensions/"],
  ["Louvre", "/colorbond-fence-extensions/louvre/"],
  ["Horizontal slat", "/colorbond-fence-extensions/slat/"],
  ["Lattice", "/colorbond-fence-extensions/lattice/"],
  ["Solid sheet", "/colorbond-fence-extensions/sheet/"],
  ["DIY kits", "/colorbond-fence-extensions/diy-kits/"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-topbar">
        <div className="wrap site-topbar-inner">
          <p>Australian Colorbond fencing specialists</p>
          <p>{licenceText()}</p>
          <p className="site-topbar-abn">{abnText()}</p>
          <div className="site-topbar-actions">
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            <Link href="/contact/?mode=quick">Quick Contact</Link>
            <Link href="/contact/?mode=detailed">Detailed Contact</Link>
            <Link href="/book-site-inspection/">Book inspection</Link>
          </div>
        </div>
      </div>
      <div className="site-brandbar">
        <div className="wrap site-brandbar-inner">
          <Link href="/" className="site-logo">
            <Image src="/brand/logo.png" alt="Fencing.au" width={72} height={72} priority />
            <span>
              <strong>Fencing.au</strong>
              <em>Colorbond fencing, gates and extensions</em>
            </span>
          </Link>
          <div className="site-brand-search">
            <SearchMegaMenu />
          </div>
          <div className="site-brand-actions">
            <a href={`tel:${site.phoneTel}`} className="site-phone-block">
              <small>Call today</small>
              <strong>{site.phoneDisplay}</strong>
            </a>
            <Link href="/book-site-inspection/" className="btn btn-copper">
              Book inspection
            </Link>
          </div>
          <div className="site-header-mobile">
            <a href={`tel:${site.phoneTel}`} className="site-phone">
              {site.phoneDisplay}
            </a>
            <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>
      <div className="site-navbar">
        <nav className="wrap site-nav" aria-label="Primary">
          <Link href="/">Home</Link>
          <div className="site-nav-group">
            <Link href="/colorbond-fencing/">Colorbond Fencing</Link>
            <div className="site-nav-menu">
              {fencingLinks.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
          </div>
          <div className="site-nav-group">
            <Link href="/colorbond-fence-extensions/">Fence Extensions</Link>
            <div className="site-nav-menu">
              {extensionLinks.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
          </div>
          <div className="site-nav-group">
            <Link href="/colorbond-gates/">Gates</Link>
            <div className="site-nav-menu">
              {gateLinks.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </div>
          </div>
          <Link href="/colorbond-colours/">Colour Chart</Link>
          <Link href="/gallery/">Gallery</Link>
          <Link href="/videos/">Videos</Link>
          <Link href="/locations/">Locations</Link>
          <Link href="/knowledge/">Knowledge</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
      </div>
      {open ? (
        <div id="mobile-nav" className="site-mobile-panel">
          <div className="wrap site-mobile-links">
            <SearchMegaMenu compact />
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/colorbond-fencing/" onClick={() => setOpen(false)}>Colorbond Fencing</Link>
            <Link href="/colorbond-gates/" onClick={() => setOpen(false)}>Colorbond Gates</Link>
            <Link href="/colorbond-fence-extensions/" onClick={() => setOpen(false)}>Fence Extensions</Link>
            <Link href="/colorbond-colours/" onClick={() => setOpen(false)}>Colour Chart</Link>
            <Link href="/gallery/" onClick={() => setOpen(false)}>Gallery</Link>
            <Link href="/videos/" onClick={() => setOpen(false)}>Videos</Link>
            <Link href="/locations/" onClick={() => setOpen(false)}>Locations</Link>
            <Link href="/knowledge/" onClick={() => setOpen(false)}>Knowledge Centre</Link>
            <Link href="/about/" onClick={() => setOpen(false)}>About</Link>
            <Link href="/contact/?mode=quick" onClick={() => setOpen(false)}>Quick Contact</Link>
            <Link href="/contact/?mode=detailed" onClick={() => setOpen(false)}>Detailed Contact</Link>
            <a href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
            {site.emails.slice(0, 4).map((email) => (
              <a key={email.address} href={`mailto:${email.address}`}>{email.address}</a>
            ))}
            <Link href="/book-site-inspection/" className="btn btn-copper" onClick={() => setOpen(false)}>
              Book a free site inspection
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
