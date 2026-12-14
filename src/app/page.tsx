import { DepartmentBar } from "@/components/department-bar";
import { Header } from "@/components/header";
import { HeroCarousel } from "@/components/hero-carousel";
import { MarketProvider } from "@/components/market-state";

export default function Home() {
  return (
    <MarketProvider>
      <div id="top">
        <Header />
        <DepartmentBar />
        <main>
          <HeroCarousel />
        </main>
      </div>
    </MarketProvider>
  );
}
