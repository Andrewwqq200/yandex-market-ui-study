"use client";

import { catalog } from "@/data/home";
import { createContext, useContext, useMemo, useState } from "react";

type MarketState = {
  query: string;
  setQuery: (value: string) => void;
  catalogOpen: boolean;
  setCatalogOpen: (value: boolean) => void;
  activeCategory: string;
  setActiveCategory: (value: string) => void;
};

const MarketContext = createContext<MarketState | null>(null);

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(catalog[0].id);
  const value = useMemo(
    () => ({ query, setQuery, catalogOpen, setCatalogOpen, activeCategory, setActiveCategory }),
    [query, catalogOpen, activeCategory],
  );

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
}

export function useMarket() {
  const value = useContext(MarketContext);
  if (!value) {
    throw new Error("useMarket must be used within MarketProvider");
  }
  return value;
}
