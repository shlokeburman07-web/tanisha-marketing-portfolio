import { FixedHeader } from "@/components/layout/FixedHeader";
import { ContactBar } from "@/components/home/ContactBar";
import { Hero } from "@/components/home/Hero";
import { ScrollIndicator } from "@/components/home/ScrollIndicator";
import { PortfolioSection } from "@/components/portfolio/PortfolioSection";
import { BottomNavigation } from "@/components/navigation/BottomNavigation";

export default function Home() {
  return (
    <main className="site-shell">
      <FixedHeader />
      <div className="page-content" aria-label="Portfolio content">
        <ContactBar />
        <Hero />
        <ScrollIndicator />
        <PortfolioSection />
      </div>
      <BottomNavigation />
    </main>
  );
}
