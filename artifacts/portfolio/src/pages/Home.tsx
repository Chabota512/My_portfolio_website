import Navbar from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { WhatIDo } from "@/components/sections/WhatIDo";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Explorations } from "@/components/sections/Explorations";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { About } from "@/components/sections/About";
import { Certificates } from "@/components/sections/Certificates";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";
import { useAnalytics } from "@/hooks/useAnalytics";
import { PortfolioDataProvider } from "@/contexts/PortfolioDataContext";

function AnalyticsTracker() {
  useAnalytics();
  return null;
}

export default function Home() {
  return (
    <PortfolioDataProvider>
      <div className="min-h-screen w-full font-sans selection:bg-primary/30">
        <AnalyticsTracker />
        <div className="noise-overlay" />
        <Navbar />

        <main>
          <Hero />
          <WhatIDo />
          <FeaturedProjects />
          <Explorations />
          <Skills />
          <Achievements />
          <About />
          <Certificates />
          <Gallery />
        </main>

        <Contact />
      </div>
    </PortfolioDataProvider>
  );
}
