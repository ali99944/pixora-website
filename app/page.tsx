import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { BusinessSolutions } from "@/modules/home/components/business_solutions";
import { CoreEngineering } from "@/modules/home/components/core_services";
import { CTA } from "@/modules/home/components/cta";
import { Deevrise } from "@/modules/home/components/deevrise";
import { DigitalAssets } from "@/modules/home/components/digital_assets";
import { Hero } from "@/modules/home/components/hero";
import { MarketingServices } from "@/modules/home/components/marketing_solutions";
import { SpecializedSolutions } from "@/modules/home/components/specialized_solutions";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans antialiased selection:bg-primary-light selection:text-primary-text">
      <Navbar />
      
      {/* 1. Hero */}
      <Hero />
      
      {/* 2. Services Type 1: Core */}
      <CoreEngineering />
      
      {/* 3. Services Type 2 (Split): QR & Profile */}
      <SpecializedSolutions />

      {/* 4. Services Type 3: SaaS Solutions */}
      <BusinessSolutions />

      {/* 5. Services Type 2 (Remaining) & 4: Assets */}
      <DigitalAssets />

      {/* 6. Services Type 4: Marketing */}
      <MarketingServices />
      
      <CTA />
      <Footer />
    </main>
  );
}