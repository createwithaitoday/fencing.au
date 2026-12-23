"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function HeroSlider({
  slides,
}: {
  slides: { src: string; alt: string }[];
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="hero-slider" aria-roledescription="carousel">
      {slides.map((slide, slideIndex) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={slideIndex === 0}
          loading={slideIndex === 0 ? "eager" : "lazy"}
          sizes="100vw"
          className={`home-hero-image ${slideIndex === index ? "is-active" : ""}`}
        />
      ))}
      <button type="button" className="hero-slider-nav prev" aria-label="Previous photograph" onClick={() => setIndex((value) => (value - 1 + slides.length) % slides.length)}>
        ‹
      </button>
      <button type="button" className="hero-slider-nav next" aria-label="Next photograph" onClick={() => setIndex((value) => (value + 1) % slides.length)}>
        ›
      </button>
      <div className="hero-slider-dots">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show photograph ${slideIndex + 1}`}
            className={slideIndex === index ? "is-active" : ""}
            onClick={() => setIndex(slideIndex)}
          />
        ))}
      </div>
    </div>
  );
}
