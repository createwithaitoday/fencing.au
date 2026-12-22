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
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(242,239,232,0.94)] backdrop-blur">
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <Link href="/" className="display text-2xl tracking-tight no-underline">
          Fencing.au
        </Link>
        <nav className="hidden items-center gap-5 text-sm lg:flex" aria-label="Primary">
          <Link href="/">Home</Link>
          <details className="relative">
            <summary className="cursor-pointer list-none">Colorbond Fencing</summary>
            <div className="absolute left-0 mt-3 min-w-56 border border-[var(--line)] bg-[var(--paper)] p-3 shadow-sm">
              {fencingLinks.map(([label, href]) => (
                <Link key={href} href={href} className="block py-1">
                  {label}
                </Link>
              ))}
            </div>
          </details>
          <details className="relative">
            <summary className="cursor-pointer list-none">Colorbond Gates</summary>
            <div className="absolute left-0 mt-3 min-w-56 border border-[var(--line)] bg-[var(--paper)] p-3 shadow-sm">
              {gateLinks.map(([label, href]) => (
                <Link key={href} href={href} className="block py-1">
                  {label}
                </Link>
              ))}
            </div>
          </details>
          <details className="relative">
            <summary className="cursor-pointer list-none">Fence Extensions</summary>
            <div className="absolute left-0 mt-3 min-w-56 border border-[var(--line)] bg-[var(--paper)] p-3 shadow-sm">
              {extensionLinks.map(([label, href]) => (
                <Link key={href} href={href} className="block py-1">
                  {label}
                </Link>
              ))}
            </div>
          </details>
          <Link href="/melbourne/">Melbourne</Link>
          <Link href="/brisbane/">Brisbane</Link>
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${site.phoneTel}`} className="text-sm font-semibold">
            {site.phoneDisplay}
          </a>
          <Link href="/get-a-quote/" className="btn btn-copper">
            Get a Quote
          </Link>
        </div>
        <button
          className="btn btn-line lg:hidden"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
      </div>
      {open ? (
        <div className="border-t border-[var(--line)] bg-[var(--paper)] lg:hidden">
          <div className="wrap grid gap-2 py-4 text-sm">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/colorbond-fencing/" onClick={() => setOpen(false)}>Colorbond Fencing</Link>
            <Link href="/colorbond-gates/" onClick={() => setOpen(false)}>Colorbond Gates</Link>
            <Link href="/colorbond-fence-extensions/" onClick={() => setOpen(false)}>Fence Extensions</Link>
            <Link href="/melbourne/" onClick={() => setOpen(false)}>Melbourne</Link>
            <Link href="/brisbane/" onClick={() => setOpen(false)}>Brisbane</Link>
            <Link href="/about/" onClick={() => setOpen(false)}>About</Link>
            <Link href="/contact/" onClick={() => setOpen(false)}>Contact</Link>
            <Link href="/knowledge/" onClick={() => setOpen(false)}>Knowledge centre</Link>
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
