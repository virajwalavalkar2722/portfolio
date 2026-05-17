"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const ROLES = ["Software Developer", "Full Stack Developer", "Open Source Dev", "Cloud Builder"];
const HLS_SRC = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export default function HeroSection() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const blurRefs = useRef<HTMLElement[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // HLS video setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const setupVideo = async () => {
      const Hls = (await import("hls.js")).default;
      if (Hls.isSupported()) {
        const hls = new Hls({ startLevel: -1 });
        hls.loadSource(HLS_SRC);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => video.play().catch(() => {}));
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = HLS_SRC;
        video.play().catch(() => {});
      }
    };
    setupVideo();
  }, []);

  // Role cycling
  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2500);
    return () => clearInterval(t);
  }, []);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      if (nameRef.current) {
        tl.fromTo(nameRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, delay: 0.1 });
      }
      const blurEls = blurRefs.current.filter(Boolean);
      if (blurEls.length > 0) {
        tl.fromTo(
          blurEls,
          { opacity: 0, filter: "blur(10px)", y: 20 },
          { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
          "-=0.6"
        );
      }
    });
    return () => ctx.revert();
  }, []);

  const addBlurRef = (el: HTMLElement | null) => {
    if (el && !blurRefs.current.includes(el)) blurRefs.current.push(el);
  };

  const scrollToWorks = () => document.getElementById("works")?.scrollIntoView({ behavior: "smooth" });
  const scrollToContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="relative h-screen flex flex-col overflow-hidden" style={{ background: "hsl(0 0% 4%)" }}>
      {/* Background HLS Video — pushed lower */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute left-1/2 object-cover w-full"
          style={{
            opacity: 0.45,
            top: "40%",
            transform: "translate(-50%, -40%)",
            minWidth: "100%",
            minHeight: "70%",
            height: "auto",
          }}
        />
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.45)" }} />
        {/* Top fade */}
        <div
          className="absolute top-0 left-0 right-0 h-40 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, hsl(0 0% 4%) 0%, transparent 100%)" }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-60 pointer-events-none"
          style={{ background: "linear-gradient(to top, hsl(0 0% 4%) 0%, transparent 100%)" }}
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 mt-16">
        {/* Eyebrow */}
        <p
          ref={addBlurRef}
          className="text-xs uppercase tracking-[0.35em] mb-6"
          style={{ color: "hsl(0 0% 50%)", fontFamily: "'Inter', sans-serif" }}
        >
          Final Year Computer Engineering Student 
        </p>

        {/* Name */}
        <h1
          ref={nameRef}
          className="text-6xl md:text-8xl lg:text-[7rem] leading-[0.88] tracking-tight mb-6 opacity-0"
          style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "hsl(0 0% 96%)" }}
        >
          Viraj Walavalkar
        </h1>

        {/* Role line */}
        <p
          ref={addBlurRef}
          className="text-sm md:text-base mb-4"
          style={{ color: "hsl(0 0% 50%)", fontFamily: "'Inter', sans-serif" }}
        >
          Currently a{" "}
          <span
            key={roleIndex}
            className="animate-v2-role inline-block"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "hsl(0 0% 90%)" }}
          >
            {ROLES[roleIndex]}
          </span>
        </p>

        {/* Description — resume accurate, no hyphens */}
        <p
          ref={addBlurRef}
          className="text-sm md:text-base max-w-[520px] mb-12"
          style={{ color: "hsl(0 0% 48%)", fontFamily: "'Inter', sans-serif", lineHeight: 1.75 }}
        >
          Proficient in React, Next.js and Node.js with AWS cloud integration. Built and shipped real-world products
          including a live e-commerce platform serving actual customers.
        </p>

        {/* CTAs */}
        <div ref={addBlurRef} className="inline-flex gap-4 flex-wrap justify-center">
          <div className="relative group gradient-border-ring rounded-full">
            <button
              onClick={scrollToWorks}
              className="relative rounded-full text-sm px-7 py-3.5 font-medium transition-all duration-200 group-hover:scale-105"
              style={{ background: "hsl(0 0% 96%)", color: "hsl(0 0% 4%)", fontFamily: "'Inter', sans-serif" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "hsl(0 0% 4%)";
                (e.currentTarget as HTMLElement).style.color = "hsl(0 0% 96%)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "hsl(0 0% 96%)";
                (e.currentTarget as HTMLElement).style.color = "hsl(0 0% 4%)";
              }}
            >
              See Work
            </button>
          </div>

          <div className="relative group gradient-border-ring rounded-full">
            <button
              onClick={scrollToContact}
              className="relative rounded-full text-sm px-7 py-3.5 font-medium transition-all duration-200 group-hover:scale-105"
              style={{
                background: "hsl(0 0% 4%)",
                color: "hsl(0 0% 96%)",
                border: "1px solid hsl(0 0% 15%)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Get in Touch ↗
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex flex-col items-center pb-10 gap-3">
        <span className="text-[10px] uppercase tracking-[0.25em]" style={{ color: "hsl(0 0% 40%)" }}>
          SCROLL
        </span>
        <div className="w-px h-10 overflow-hidden" style={{ background: "hsl(0 0% 12%)" }}>
          <div
            className="w-full animate-v2-scroll-down"
            style={{ height: "40%", background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)" }}
          />
        </div>
      </div>
    </section>
  );
}
