"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/data/site";

const fencingLinks = [
  ["Colorbond fencing", "/colorbond-fencing/"],
  ["Installation", "/colorbond-fence-installation/"],
  ["Replacement", "/colorbond-fence-replacement/"],
  ["Prices", "/colorbond-fence-prices/"],
  ["Colours", "/colorbond-fence-colours/"],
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
      <div className="wrap site-header-bar">
        <Link href="/" className="site-logo">
          Fencing.au
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <div className="site-nav-group">
            <Link href="/colorbond-fencing/">Colorbond Fencing</Link>
            <div className="site-nav-menu">
              {fencingLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div className="site-nav-group">
            <Link href="/colorbond-gates/">Colorbond Gates</Link>
            <div className="site-nav-menu">
              {gateLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div className="site-nav-group">
            <Link href="/colorbond-fence-extensions/">Fence Extensions</Link>
            <div className="site-nav-menu">
              {extensionLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/melbourne/">Melbourne</Link>
          <Link href="/brisbane/">Brisbane</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
        <div className="site-header-actions">
          <a href={`tel:${site.phoneTel}`} className="site-phone">
            {site.phoneDisplay}
          </a>
          <Link href="/get-a-quote/" className="btn btn-copper">
            Get a Quote
          </Link>
        </div>
        <div className="site-header-mobile">
          <a href={`tel:${site.phoneTel}`} className="site-phone">
            {site.phoneDisplay}
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-nav" className="site-mobile-panel">
          <div className="wrap site-mobile-links">
            <Link href="/colorbond-fencing/" onClick={() => setOpen(false)}>
              Colorbond Fencing
            </Link>
            <Link href="/colorbond-gates/" onClick={() => setOpen(false)}>
              Colorbond Gates
            </Link>
            <Link href="/colorbond-fence-extensions/" onClick={() => setOpen(false)}>
              Fence Extensions
            </Link>
            <Link href="/melbourne/" onClick={() => setOpen(false)}>
              Melbourne
            </Link>
            <Link href="/brisbane/" onClick={() => setOpen(false)}>
              Brisbane
            </Link>
            <Link href="/about/" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link href="/contact/" onClick={() => setOpen(false)}>
              Contact
            </Link>
            <a href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
            <Link href="/get-a-quote/" className="btn btn-copper" onClick={() => setOpen(false)}>
              Get a Quote
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
