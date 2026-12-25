"use client";

import { useEffect } from "react";
import { initScrollDirector } from "@/lib/scrollDirector";
import { ArrivalSection } from "./ArrivalSection";
import { ShowroomSection } from "./ShowroomSection";
import { PavilionSection } from "./PavilionSection";
import { FamiliesSection } from "./FamiliesSection";
import { EngineeringSection } from "./EngineeringSection";
import { DispatchesSection } from "./DispatchesSection";
import { ExchangeSection } from "./ExchangeSection";

export function HomeWalkthroughClient() {
  useEffect(() => {
    const cleanup = initScrollDirector();
    return () => {
      cleanup();
    };
  }, []);

  return (
    <main id="main-content">
      <ArrivalSection />
      <ShowroomSection />
      <PavilionSection />
      <FamiliesSection />
      <EngineeringSection />
      <DispatchesSection />
      <ExchangeSection />
    </main>
  );
}
