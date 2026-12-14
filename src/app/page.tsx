import { DepartmentBar } from "@/components/department-bar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroCarousel } from "@/components/hero-carousel";
import { ProductGrid } from "@/components/product-grid";
import { MarketProvider } from "@/components/market-state";

export default function Home() {
  return (
    <MarketProvider>
      <div id="top" className="w-full min-w-0">
        <Header />
        <DepartmentBar />
        <main>
          <HeroCarousel />
          <ProductGrid />
        </main>
        <Footer />
      </div>
    </MarketProvider>
  );
}
