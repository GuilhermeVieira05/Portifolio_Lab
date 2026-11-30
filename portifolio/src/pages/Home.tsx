import { useEffect } from "react";
import { HeroSection } from "../sections/HeroSection";
import { StackRow } from "../sections/StackRow";
import { FeaturedProjects } from "../sections/FeaturedProjects";
import { ServicesSection } from "../sections/ServicesSection";
import { ProcessSection } from "../sections/ProcessSection";
import { FaqSection } from "../sections/FaqSection";
import { CtaBand } from "../sections/CtaBand";
import { health } from "../api/healthApi";

export function Home() {
  // acorda o backend do assistente na primeira visita da sessão
  useEffect(() => {
    if (sessionStorage.getItem("visited_session")) return;
    sessionStorage.setItem("visited_session", "1");
    health().catch(() => undefined);
  }, []);

  return (
    <>
      <HeroSection />
      <StackRow />
      <FeaturedProjects />
      <ServicesSection />
      <ProcessSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
