import { Header } from "@/components/header";
import { MarketProvider } from "@/components/market-state";

export default function Home() {
  return (
    <MarketProvider>
      <div id="top">
        <Header />
        <main className="min-h-[50vh]" />
      </div>
    </MarketProvider>
  );
}
