"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", id: "hero" },
  { label: "Work", id: "works" },
  { label: "Resume", id: "resume" },
];

const RESUME_URL = "https://drive.google.com/file/d/1QqNc0UunCAoDsAA1MKkJfeJaYTRBxN9S/view?usp=sharing";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (id === "resume") {
      window.open(RESUME_URL, "_blank");
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div
        className="inline-flex items-center rounded-full backdrop-blur-md border px-2 py-2 gap-1 transition-shadow duration-300"
        style={{
          background: "hsl(0 0% 8% / 0.9)",
          borderColor: "rgba(255,255,255,0.1)",
          boxShadow: scrolled
            ? "0 4px 24px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)"
            : "none",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("hero")}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          className="relative w-9 h-9 rounded-full flex items-center justify-center"
          style={{ transition: "transform 0.2s ease", transform: logoHovered ? "scale(1.1)" : "scale(1)" }}
        >
          <span
            className="absolute inset-0 rounded-full"
            style={{
              background: logoHovered
                ? "linear-gradient(270deg, #89AACC 0%, #4E85BF 100%)"
                : "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
              transition: "background 0.3s ease",
            }}
          />
          <span
            className="absolute inset-[1.5px] rounded-full flex items-center justify-center"
            style={{ background: "hsl(0 0% 4%)" }}
          >
            <span
              className="text-[13px]"
              style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "hsl(0 0% 96%)" }}
            >
              VW
            </span>
          </span>
        </button>

        <span className="hidden sm:block w-px h-5 mx-1" style={{ background: "hsl(0 0% 12%)" }} />

        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className="text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2"
            style={{
              color: "hsl(0 0% 65%)",
              background: "transparent",
              fontFamily: "'Inter', sans-serif",
              transition: "color 0.15s ease, background 0.15s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "hsl(0 0% 96%)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "hsl(0 0% 65%)";
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            {link.label}
          </button>
        ))}

        <span className="hidden sm:block w-px h-5 mx-1" style={{ background: "hsl(0 0% 12%)" }} />

        {/* Say hi button */}
        <div className="relative group">
          <span
            className="absolute -inset-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)" }}
          />
          <button
            onClick={() => scrollTo("contact")}
            className="relative text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1"
            style={{ background: "hsl(0 0% 8%)", color: "hsl(0 0% 96%)", fontFamily: "'Inter', sans-serif" }}
          >
            Say hi ↗
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
