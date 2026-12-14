"use client";

import { catalog } from "@/data/home";
import { useMarket } from "@/components/market-state";
import { useEffect } from "react";

export function CatalogMenu() {
  const { catalogOpen, setCatalogOpen, activeCategory, setActiveCategory, setQuery } = useMarket();
  const current = catalog.find((item) => item.id === activeCategory) ?? catalog[0];

  useEffect(() => {
    if (!catalogOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCatalogOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [catalogOpen, setCatalogOpen]);

  if (!catalogOpen) return null;

  const choose = (value: string) => {
    setQuery(value);
    setCatalogOpen(false);
  };

  return (
    <>
      <button type="button" aria-label="Закрыть каталог" className="fixed inset-0 z-30 bg-black/25" onClick={() => setCatalogOpen(false)} />
      <div
        id="catalog-menu"
        role="dialog"
        aria-label="Каталог"
        className="absolute inset-x-0 top-full z-40 h-[min(600px,70vh)] border-b border-line bg-white"
      >
        <div className="mx-auto flex h-full max-w-[1440px]">
          <ul className="w-[260px] shrink-0 overflow-y-auto border-r border-line py-2 sm:w-[300px]">
            {catalog.map((item) => {
              const active = item.id === current.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`flex w-full items-center px-6 py-2.5 text-left text-[15px] ${active ? "bg-well font-medium" : "hover:bg-well/70"}`}
                    onMouseEnter={() => setActiveCategory(item.id)}
                    onFocus={() => setActiveCategory(item.id)}
                    onClick={() => choose(item.name)}
                  >
                    {item.name}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="grid flex-1 grid-cols-1 content-start gap-8 overflow-y-auto p-6 sm:grid-cols-2 sm:p-8 xl:grid-cols-4">
            {current.groups.map((group) => (
              <section key={group.title}>
                <h3 className="mb-3 text-[15px] font-medium">{group.title}</h3>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link}>
                      <button type="button" className="text-left text-sm text-muted hover:text-foreground" onClick={() => choose(link)}>
                        {link}
                      </button>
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
