"use client";

import { Placeholder } from "@/components/placeholder";
import { useMarket } from "@/components/market-state";
import { useEffect } from "react";

const categories = Array.from({ length: 14 }, (_, index) => index);
const columns = Array.from({ length: 4 }, (_, index) => index);

export function CatalogMenu() {
  const { catalogOpen, setCatalogOpen, activeCategory, setActiveCategory } = useMarket();

  useEffect(() => {
    if (!catalogOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCatalogOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [catalogOpen, setCatalogOpen]);

  if (!catalogOpen) return null;

  return (
    <>
      <button type="button" aria-label="Закрыть каталог" className="fixed inset-0 z-30 bg-black/25" onClick={() => setCatalogOpen(false)} />
      <div
        id="catalog-menu"
        role="dialog"
        aria-label="Каталог"
        className="absolute inset-x-0 top-full z-40 h-[min(560px,72vh)] border-b border-line bg-white"
      >
        <div className="mx-auto flex h-full max-w-[1440px] flex-col md:flex-row">
          <ul className="flex w-full min-w-0 shrink-0 gap-2 overflow-x-auto border-b border-line p-3 md:block md:w-[280px] md:overflow-y-auto md:border-r md:border-b-0 md:py-2">
            {categories.map((index) => {
              const active = index === activeCategory;
              return (
                <li key={index} className="shrink-0 md:w-full">
                  <button
                    type="button"
                    aria-label={`Категория ${index + 1}`}
                    className={`flex w-full items-center rounded-xl px-4 py-3 md:rounded-none ${active ? "bg-well" : "hover:bg-well/70"}`}
                    onMouseEnter={() => setActiveCategory(index)}
                    onFocus={() => setActiveCategory(index)}
                    onClick={() => setActiveCategory(index)}
                  >
                    <Placeholder className="h-3 max-w-full" style={{ width: 72 + (index % 4) * 28 }} />
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="grid flex-1 grid-cols-1 content-start gap-8 overflow-y-auto p-4 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
            {columns.map((column) => (
              <section key={column} aria-label={`Группа ${column + 1}`}>
                <Placeholder className="mb-4 h-4 w-28 bg-foreground/15" />
                <ul className="space-y-3">
                  {Array.from({ length: 5 }, (_, row) => (
                    <li key={row}>
                      <Placeholder className="h-3 max-w-full" style={{ width: `${58 + ((column + row + activeCategory) % 5) * 8}%` }} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
