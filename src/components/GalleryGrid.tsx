"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import gallery from "@/data/gallery.json";

const categories = [...new Set(gallery.flatMap((item) => item.categories))];

export function GalleryGrid() {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<(typeof gallery)[number] | null>(null);
  const items = useMemo(
    () => (category === "All" ? gallery : gallery.filter((item) => item.categories.includes(category))),
    [category],
  );

  return (
    <div>
      <div className="gallery-filters">
        {["All", ...categories].map((item) => (
          <button key={item} type="button" className={item === category ? "is-active" : ""} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {items.map((item) => (
          <button key={item.src} type="button" className="gallery-tile" onClick={() => setActive(item)}>
            <Image src={item.src} alt={item.alt} width={700} height={500} />
            <span>{item.caption}</span>
          </button>
        ))}
      </div>
      {active ? (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <Image src={active.src} alt={active.alt} width={1400} height={1000} />
            <p>{active.caption}</p>
            <button type="button" className="btn btn-line" onClick={() => setActive(null)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
