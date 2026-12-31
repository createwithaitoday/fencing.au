"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { colourAlternativeNames, colourSearchVariations, colours, searchColours } from "@/data/colours";

export function ColourChart() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchColours(query), [query]);

  return (
    <div>
      <label className="field">
        Search colours by official name, supplier term or spelling
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Monument, charcoal, woodland gray" />
      </label>
      <p className="mt-3 text-sm text-[var(--ink-soft)]">{results.length} of {colours.length} colour records</p>
      <div className="colour-grid">
        {results.map((colour) => {
          const alternativeNames = colourAlternativeNames(colour);
          const searchVariations = colourSearchVariations(colour);
          return (
            <Link key={colour.slug} href={`/colorbond-colours/${colour.slug}/`} className="colour-card">
              <span className="colour-swatch" style={{ background: colour.hex }} />
              <strong>{colour.name}</strong>
              <em>{colour.official ? "Official BlueScope name" : "Search variation, not an official colour name"}</em>
              <span className="colour-aliases">
                {alternativeNames.length
                  ? `Also known as: ${alternativeNames.join(", ")}`
                  : "No alternative names recorded."}
              </span>
              {searchVariations.length ? (
                <span className="colour-search-terms">Search variations: {searchVariations.join(", ")}</span>
              ) : null}
              <span>{colour.summary}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
