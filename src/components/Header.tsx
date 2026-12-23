"use client";

import Image from "next/image";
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
      <div className="site-topbar">
        <div className="wrap site-topbar-inner">
          <p>Australian Colorbond fencing specialists</p>
          <p>Sydney, Melbourne and Brisbane</p>
          <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
          <Link href="/get-a-quote/">Quick quote</Link>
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
          <div className="site-brand-actions">
            <a href={`tel:${site.phoneTel}`} className="site-phone-block">
              <small>Call today</small>
              <strong>{site.phoneDisplay}</strong>
            </a>
            <Link href="/get-a-quote/" className="btn btn-copper">
              Get a quote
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
      </div>
      <div className="site-navbar">
        <nav className="wrap site-nav" aria-label="Primary">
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
            <Link href="/colorbond-fence-extensions/">Fence Extensions</Link>
            <div className="site-nav-menu">
              {extensionLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div className="site-nav-group">
            <Link href="/colorbond-gates/">Gates</Link>
            <div className="site-nav-menu">
              {gateLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/locations/">Locations</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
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
            <Link href="/locations/" onClick={() => setOpen(false)}>
              Locations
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
