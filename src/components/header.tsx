"use client";

import { CatalogMenu } from "@/components/catalog-menu";
import { HeaderActions } from "@/components/header-actions";
import { CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { useMarket } from "@/components/market-state";

export function Header() {
  const { query, setQuery, catalogOpen, setCatalogOpen } = useMarket();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="relative z-50 mx-auto flex max-w-[1440px] flex-col gap-3 bg-white px-4 py-3 sm:px-6 lg:h-[76px] lg:flex-row lg:items-center lg:gap-3 lg:px-10 lg:py-0">
        <div className="flex w-full min-w-0 items-center gap-2 lg:w-auto">
          <a href="#top" className="flex shrink-0 items-center gap-2" aria-label="Маркет">
            <span className="relative h-8 w-[52px] sm:h-9 sm:w-[58px]" aria-hidden="true">
              <span className="absolute top-0 left-0 grid h-8 w-8 place-items-center rounded-full bg-[#fc3f1d] text-base font-extrabold text-white sm:h-9 sm:w-9 sm:text-[18px]">
                Я
              </span>
              <span className="absolute top-0 left-4 grid h-8 w-8 place-items-center rounded-full bg-yellow text-base font-black text-foreground sm:left-5 sm:h-9 sm:w-9 sm:text-[18px]">
                м
              </span>
            </span>
            <span className="text-xl leading-none font-extrabold tracking-tight sm:text-[26px]">Маркет</span>
          </a>
          <button
            type="button"
            className="flex h-10 shrink-0 items-center gap-2 rounded-2xl bg-yellow px-3 text-sm font-medium sm:h-12 sm:px-4 sm:text-[15px]"
            aria-haspopup="dialog"
            aria-expanded={catalogOpen}
            aria-controls="catalog-menu"
            onClick={() => setCatalogOpen(!catalogOpen)}
          >
            <MenuIcon className="h-5 w-5" />
            <span className="hidden min-[420px]:inline">Каталог</span>
          </button>
        </div>

        <label className="flex h-11 w-full min-w-0 items-center gap-2 rounded-2xl border-[3px] border-yellow bg-white px-3 sm:h-12 lg:max-w-[520px] lg:flex-1">
          <SearchIcon className="h-5 w-5 shrink-0 text-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Найти товары"
            aria-label="Найти товары"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted/60 sm:text-[17px]"
          />
          {query ? (
            <button type="button" aria-label="Стереть" onClick={() => setQuery("")} className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted hover:bg-well">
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
