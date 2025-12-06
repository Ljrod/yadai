import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutUsSection } from "@/components/sections/about-us-section";
import { WorkShowcaseSection } from "@/components/sections/work-showcase-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <WorkShowcaseSection />
        <AboutUsSection />
      </main>
      <Footer />
    </div>
  );
}
