"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { searchCatalogue } from "@/data/search-catalogue";

export function SearchMegaMenu({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const root = useRef<HTMLDivElement>(null);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchCatalogue;
    return searchCatalogue
      .map((section) => ({
        ...section,
        links: section.links.filter((link) => `${link.label} ${link.summary || ""} ${section.title}`.toLowerCase().includes(q)),
      }))
      .filter((section) => section.links.length);
  }, [query]);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    const value = query.trim();
    window.location.href = value ? `/search/?q=${encodeURIComponent(value)}` : "/search/";
  }

  return (
    <div className={`search-mega ${compact ? "is-compact" : ""}`} ref={root}>
      <form onSubmit={submit}>
        <label className="sr-only" htmlFor={compact ? "mobile-site-search" : "site-search"}>
          Search the site
        </label>
        <input
          id={compact ? "mobile-site-search" : "site-search"}
          value={query}
          placeholder="Search pages, colours, suburbs"
          autoComplete="off"
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
        />
      </form>
      {open ? (
        <div className="search-mega-panel" role="dialog" aria-label="Site pages">
          <div className="search-mega-head">
            <div>
              <p className="kicker">Browse Fencing.au</p>
              <h2>All pages, arranged by topic</h2>
            </div>
            <Link href={query.trim() ? `/search/?q=${encodeURIComponent(query.trim())}` : "/search/"} onClick={() => setOpen(false)}>
              Open full search
            </Link>
          </div>
          <div className="search-mega-grid">
            {sections.map((section) => (
              <section key={section.title}>
                <h3>{section.title}</h3>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} onClick={() => setOpen(false)}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
