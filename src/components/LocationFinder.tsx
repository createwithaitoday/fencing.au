"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Council = { slug: string; name: string; suburbCount: number; seoUrl: string; market: string };
type Hit = { id: string; name: string; postcode: string; councilName: string; seoUrl: string };

function stateFromTimeZone(timeZone: string) {
  if (timeZone === "Australia/Melbourne" || timeZone === "Australia/Hobart") return "VIC";
  if (timeZone === "Australia/Brisbane" || timeZone === "Australia/Lindeman") return "QLD";
  if (timeZone.startsWith("Australia/")) return "NSW";
  return "";
}

export function LocationFinder({
  councils,
  suburbCount,
  defaultState,
}: {
  councils?: Council[];
  suburbCount?: number;
  defaultState?: "NSW" | "VIC" | "QLD";
}) {
  const [state, setState] = useState<"NSW" | "VIC" | "QLD">(defaultState || "NSW");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Hit[]>([]);
  const market = state === "VIC" ? "melbourne" : state === "QLD" ? "brisbane" : "sydney";
  const visibleCouncils = (councils || []).filter((council) => council.market === market);

  useEffect(() => {
    if (defaultState) return;
    let cancelled = false;
    fetch("/api/geo/")
      .then((response) => response.json())
      .then((data) => {
        if (cancelled) return;
        if (data.source === "cloudflare" && (data.state === "NSW" || data.state === "VIC" || data.state === "QLD")) {
          setState(data.state);
          return;
        }
        const guessed = stateFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
        if (guessed === "NSW" || guessed === "VIC" || guessed === "QLD") setState(guessed);
      })
      .catch(() => {
        const guessed = stateFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
        if (!cancelled && (guessed === "NSW" || guessed === "VIC" || guessed === "QLD")) setState(guessed);
      });
    return () => {
      cancelled = true;
    };
  }, [defaultState]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const handle = window.setTimeout(() => {
      fetch(`/api/locations/search/?q=${encodeURIComponent(query)}&market=${market}`)
        .then((response) => response.json())
        .then((data) => setResults(data.results || []))
        .catch(() => setResults([]));
    }, 200);
    return () => window.clearTimeout(handle);
  }, [query, market]);

  return (
    <div className="location-finder">
      <div className="location-finder-controls">
        <label className="field">
          State
          <select value={state} onChange={(event) => setState(event.target.value as "NSW" | "VIC" | "QLD")}>
            <option>NSW</option>
            <option>VIC</option>
            <option>QLD</option>
          </select>
        </label>
        <label className="field">
          Search suburb or postcode
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Parramatta, Cranbourne, Surfers Paradise" />
        </label>
      </div>
      {results.length ? (
        <ul className="location-suggest">
          {results.map((item) => (
            <li key={item.id}>
              <Link href={item.seoUrl}>
                {item.name} {item.postcode} · {item.councilName}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {suburbCount ? <p className="mt-4">{suburbCount} verified suburbs and localities</p> : null}
      {visibleCouncils.length ? (
        <div className="council-grid">
          {visibleCouncils.map((council) => (
            <Link key={council.slug} href={council.seoUrl}>
              <strong>{council.name}</strong>
              <span>{council.suburbCount} localities</span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-4">
          Open the <Link href={`/locations/${market}/`}>full {market} directory</Link> to browse every council.
        </p>
      )}
    </div>
  );
}
