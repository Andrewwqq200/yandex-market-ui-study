import { DepartmentBar } from "@/components/department-bar";
import { Header } from "@/components/header";
import { MarketProvider } from "@/components/market-state";

export default function Home() {
  return (
    <MarketProvider>
      <div id="top">
        <Header />
        <DepartmentBar />
        <main className="min-h-[50vh]" />
      </div>
    </MarketProvider>
  );
}
