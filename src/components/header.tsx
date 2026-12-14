"use client";

import { CatalogMenu } from "@/components/catalog-menu";
import { CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { HeaderActions } from "@/components/header-actions";
import { useMarket } from "@/components/market-state";

export function Header() {
  const { query, setQuery, catalogOpen, setCatalogOpen } = useMarket();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="relative z-50 mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 bg-white px-4 py-3 sm:px-10 lg:h-[76px] lg:flex-nowrap lg:py-0">
        <a href="#top" className="flex shrink-0 items-center gap-2" aria-label="Маркет">
          <span className="relative h-9 w-[58px]" aria-hidden="true">
            <span className="absolute top-0 left-0 grid h-9 w-9 place-items-center rounded-full bg-[#fc3f1d] text-[18px] font-extrabold text-white">
              Я
            </span>
            <span className="absolute top-0 left-5 grid h-9 w-9 place-items-center rounded-full bg-yellow text-[18px] font-black text-foreground">
              м
            </span>
          </span>
          <span className="text-[26px] leading-none font-extrabold tracking-tight">Маркет</span>
        </a>

        <button
          type="button"
          className="flex h-12 shrink-0 items-center gap-2 rounded-2xl bg-yellow px-3 text-[15px] font-medium sm:px-4"
          aria-haspopup="dialog"
          aria-expanded={catalogOpen}
          aria-controls="catalog-menu"
          onClick={() => setCatalogOpen(!catalogOpen)}
        >
          <MenuIcon className="h-5 w-5" />
          <span className="hidden sm:inline">Каталог</span>
        </button>

        <label className="order-last flex h-12 min-w-0 basis-full items-center gap-2 rounded-2xl border-[3px] border-yellow bg-white px-3 lg:order-none lg:max-w-[520px] lg:flex-1 lg:basis-auto">
          <SearchIcon className="h-5 w-5 shrink-0 text-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Найти товары"
            aria-label="Найти товары"
            className="min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-muted/60"
          />
          {query ? (
            <button type="button" aria-label="Стереть" onClick={() => setQuery("")} className="grid h-7 w-7 place-items-center rounded-full text-muted hover:bg-well">
              <CloseIcon className="h-4 w-4" />
            </button>
          ) : null}
        </label>

        <HeaderActions />
      </div>
      <CatalogMenu />
    </header>
  );
}
