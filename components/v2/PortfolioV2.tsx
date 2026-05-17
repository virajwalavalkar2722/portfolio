"use client";

import { useState, useEffect } from "react";
import LoadingScreen from "./LoadingScreen";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import WorksSection from "./WorksSection";
import TechStack from "./TechStack";
import JournalSection from "./JournalSection";
import StatsSection from "./StatsSection";
import ContactFooter from "./ContactFooter";

// Module-level flag: resets on hard refresh, persists across client-side navigation
let hasLoadedOnce = false;

export default function PortfolioV2() {
  // Start with null = "unknown" to avoid hydration mismatch
  const [showLoader, setShowLoader] = useState<boolean | null>(null);

  useEffect(() => {
    // This runs only on client after mount
    if (hasLoadedOnce) {
      // Already loaded this session — skip the screen
      setShowLoader(false);
    } else {
      // First time — show the loader
      setShowLoader(true);
    }
  }, []);

  const handleLoadingComplete = () => {
    hasLoadedOnce = true;
    setShowLoader(false);
  };

  // While we haven't determined the state yet, render nothing visible
  if (showLoader === null) {
    return (
      <div style={{ background: "hsl(0 0% 4%)", minHeight: "100vh" }} />
    );
  }

  return (
    <div
      style={{
        background: "hsl(0 0% 4%)",
        color: "hsl(0 0% 96%)",
        fontFamily: "'Inter', sans-serif",
        overflowX: "clip",
      }}
    >
      {showLoader && <LoadingScreen onComplete={handleLoadingComplete} />}

      <div
        style={{
          opacity: showLoader ? 0 : 1,
          transition: "opacity 0.6s ease",
          pointerEvents: showLoader ? "none" : "auto",
        }}
      >
        <Navbar />
        <HeroSection />
        <TechStack />
        <WorksSection />
        <JournalSection />
        <StatsSection />
        <ContactFooter />
      </div>
    </div>
  );
}
