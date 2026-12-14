"use client";

import { HeartIcon } from "@/components/icons";
import { Placeholder } from "@/components/placeholder";
import { useMarket } from "@/components/market-state";
import { useState } from "react";

const cards = Array.from({ length: 12 }, (_, index) => String(index + 1));

export function ProductGrid() {
  return (
    <section aria-label="Товары" className="mx-auto mt-4 max-w-[1440px] px-4 pb-10 sm:mt-6 sm:px-6 sm:pb-12 lg:px-10">
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 min-[480px]:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {cards.map((id) => (
          <ProductCard key={id} id={id} />
        ))}
      </div>
    </section>
  );
}

function ProductCard({ id }: { id: string }) {
  const { favoriteIds, toggleFavorite } = useMarket();
  const [frame, setFrame] = useState(0);
  const saved = favoriteIds.includes(id);
  const pay = Number(id) % 3 !== 0;

  return (
    <article className="min-w-0" aria-label={`Товар ${id}`}>
      <div className="relative aspect-[208/277] overflow-hidden rounded-2xl bg-well">
        <div className="absolute inset-6 rounded-2xl bg-white/70" style={{ opacity: 0.45 + frame * 0.15 }} />
        <button
          type="button"
          aria-label={saved ? "Убрать из избранного" : "Добавить в избранное"}
          aria-pressed={saved}
          onClick={() => toggleFavorite(id)}
          className={`absolute top-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-white shadow-sm sm:top-2.5 sm:right-2.5 ${saved ? "text-sale" : "text-foreground"}`}
        >
          <HeartIcon className="h-5 w-5" filled={saved} />
        </button>
        <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5 sm:bottom-3">
          {Array.from({ length: 4 }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Фото ${index + 1}`}
              onClick={() => setFrame(index)}
              className={`h-1.5 w-1.5 rounded-full ${index === frame ? "bg-foreground" : "bg-foreground/30"}`}
            />
          ))}
        </div>
      </div>
      <Placeholder className="mt-3 h-3 w-[92%]" />
      <Placeholder className="mt-2 h-3 w-[70%]" />
      <Placeholder className={`mt-3 h-5 w-24 ${pay ? "bg-pay/25" : "bg-sale/25"}`} />
    </article>
  );
}
