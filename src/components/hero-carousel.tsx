"use client";

import { useMarket } from "@/components/market-state";
import { banners } from "@/data/home";
import { useState } from "react";

export function HeroCarousel() {
  const { setQuery } = useMarket();
  const [index, setIndex] = useState(0);
  const visible = [0, 1].map((offset) => banners[(index + offset) % banners.length]);

  const step = (direction: number) => {
    setIndex((current) => (current + direction + banners.length) % banners.length);
  };

  return (
    <section aria-roledescription="carousel" aria-label="Баннеры" className="relative mx-auto mt-4 max-w-[1440px] px-4 sm:px-10">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visible.map((banner, position) => (
          <article
            key={`${banner.id}-${position}`}
            className={`flex h-[220px] flex-col justify-center overflow-hidden rounded-[20px] px-6 sm:h-[280px] sm:px-8 ${position === 1 ? "hidden md:flex" : ""}`}
            style={{ background: banner.background, color: banner.foreground }}
          >
            <p className="text-sm font-medium opacity-70">{banner.kicker}</p>
            <h2 className="mt-2 max-w-md text-[28px] leading-tight font-extrabold tracking-tight sm:text-[34px]">{banner.title}</h2>
            <p className="mt-2 max-w-sm text-sm sm:text-base">{banner.text}</p>
            <button
              type="button"
              onClick={() => setQuery(banner.query)}
              className={`mt-5 w-fit rounded-full px-5 py-2.5 text-sm font-medium ${banner.id === "week" ? "bg-foreground text-white" : "bg-yellow text-foreground"}`}
            >
              {banner.cta}
            </button>
          </article>
        ))}
      </div>
      <button
        type="button"
        aria-label="Предыдущий баннер"
        onClick={() => step(-1)}
        className="absolute top-1/2 left-6 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-xl shadow-md sm:left-12"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Следующий баннер"
        onClick={() => step(1)}
        className="absolute top-1/2 right-6 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white text-xl shadow-md sm:right-12"
      >
        ›
      </button>
    </section>
  );
}
