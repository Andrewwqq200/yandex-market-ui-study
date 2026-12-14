"use client";

import { createContext, useContext, useMemo, useState } from "react";

type MarketState = {
  query: string;
  setQuery: (value: string) => void;
};

const MarketContext = createContext<MarketState | null>(null);

export function MarketProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState("");
  const value = useMemo(() => ({ query, setQuery }), [query]);

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
}

export function useMarket() {
  const value = useContext(MarketContext);
  if (!value) {
    throw new Error("useMarket must be used within MarketProvider");
  }
  return value;
}
