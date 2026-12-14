"use client";

import { PinIcon } from "@/components/icons";
import { useMarket } from "@/components/market-state";
import { businessLinks, cityLabel, departments } from "@/data/home";

export function DepartmentBar() {
  const { query, setQuery } = useMarket();

  const select = (name: string) => {
    setQuery(query === name ? "" : name);
  };

  return (
    <nav aria-label="Отделы" className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center px-4 sm:px-10">
        <div className="flex min-w-0 flex-1 items-center overflow-x-auto">
          {departments.map((name) => {
            const active = query === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => select(name)}
                className={`shrink-0 px-2.5 py-3 text-sm whitespace-nowrap ${active ? "font-medium" : ""}`}
                aria-pressed={active}
              >
                {name}
              </button>
            );
          })}
        </div>
        <div className="hidden shrink-0 items-center lg:flex">
          {businessLinks.map((name) => (
            <button key={name} type="button" onClick={() => select(name)} className="px-2.5 py-3 text-sm whitespace-nowrap" aria-pressed={query === name}>
              {name}
            </button>
          ))}
          <button type="button" className="flex items-center gap-1 px-2.5 py-3 text-sm whitespace-nowrap">
            <PinIcon className="h-4 w-4" />
            {cityLabel}
          </button>
        </div>
      </div>
    </nav>
  );
}
