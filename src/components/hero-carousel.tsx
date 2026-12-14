"use client";

import { Placeholder } from "@/components/placeholder";
import { useState } from "react";

const slides = [
  { id: "a", background: "linear-gradient(160deg, #f3c7b0 0%, #fff6ef 100%)" },
  { id: "b", background: "linear-gradient(135deg, #1c1b1a 0%, #4a433b 100%)", light: true },
  { id: "c", background: "linear-gradient(145deg, #ffdd00 0%, #fff4b0 100%)" },
  { id: "d", background: "linear-gradient(150deg, #d9efe4 0%, #ffffff 100%)" },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const visible = [0, 1].map((offset) => slides[(index + offset) % slides.length]);

  const step = (direction: number) => {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section aria-roledescription="carousel" aria-label="Баннеры" className="relative mx-auto mt-3 max-w-[1440px] px-4 sm:mt-4 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
        {visible.map((slide, position) => (
          <article
            key={`${slide.id}-${position}`}
            aria-label={`Баннер ${position + 1}`}
            className={`flex h-[180px] flex-col justify-center gap-3 overflow-hidden rounded-[20px] px-5 sm:h-[240px] sm:px-8 lg:h-[280px] ${position === 1 ? "hidden md:flex" : ""}`}
            style={{ background: slide.background }}
          >
            <Placeholder className={`h-3 w-16 ${slide.light ? "bg-white/30" : ""}`} />
            <Placeholder className={`h-7 w-[70%] max-w-sm ${slide.light ? "bg-white/40" : "bg-foreground/15"}`} />
            <Placeholder className={`h-3 w-40 ${slide.light ? "bg-white/25" : ""}`} />
            <span className={`mt-2 h-10 w-36 rounded-full ${slide.id === "c" ? "bg-foreground" : "bg-yellow"}`} />
          </article>
        ))}
      </div>
      <button
        type="button"
        aria-label="Предыдущий баннер"
        onClick={() => step(-1)}
        className="absolute top-1/2 left-6 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white text-xl shadow-md sm:left-8 sm:h-10 sm:w-10 lg:left-12"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Следующий баннер"
        onClick={() => step(1)}
        className="absolute top-1/2 right-6 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white text-xl shadow-md sm:right-8 sm:h-10 sm:w-10 lg:right-12"
      >
        ›
      </button>
    </section>
  );
}
