"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

interface StatProps {
  value: string;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
}

function AnimatedStat({ value, prefix = "", suffix = "", label, description }: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [displayed, setDisplayed] = useState("0");
  const numericValue = parseInt(value, 10);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1500;
    const start = Date.now();
    const raf = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * numericValue);
      setDisplayed(String(current));
      if (progress < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [isInView, numericValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center text-center py-10 px-6"
      style={{ borderRight: "1px solid hsl(0 0% 12%)" }}
    >
      <span
        className="text-6xl md:text-7xl lg:text-8xl mb-3 tabular-nums"
        style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "hsl(0 0% 96%)" }}
      >
        {prefix}{displayed}{suffix}
      </span>
      <span
        className="text-sm font-medium uppercase tracking-[0.15em] mb-2"
        style={{ color: "hsl(0 0% 96%)", fontFamily: "'Inter', sans-serif" }}
      >
        {label}
      </span>
      <span
        className="text-xs max-w-[200px]"
        style={{ color: "hsl(0 0% 53%)", fontFamily: "'Inter', sans-serif", lineHeight: 1.6 }}
      >
        {description}
      </span>
    </motion.div>
  );
}

export default function StatsSection() {
  const stats: StatProps[] = [
    {
      value: "2",
      suffix: "+",
      label: "Years Experience",
      description: "Building production-grade web and mobile applications.",
    },
    {
      value: "15",
      suffix: "+",
      label: "Projects Delivered",
      description: "From AI platforms to e-commerce and blockchain apps.",
    },
    {
      value: "100",
      suffix: "%",
      label: "Satisfied Clients",
      description: "Focused on quality, performance, and real outcomes.",
    },
  ];

  return (
    <section
      aria-label="Professional statistics"
      className="py-16 md:py-24"
      style={{ background: "hsl(0 0% 4%)", borderTop: "1px solid hsl(0 0% 12%)" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div
          className="grid grid-cols-1 md:grid-cols-3 rounded-2xl overflow-hidden"
          style={{ border: "1px solid hsl(0 0% 12%)" }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                borderRight: i < 2 ? "1px solid hsl(0 0% 12%)" : "none",
                borderBottom: "none",
              }}
            >
              <AnimatedStat {...stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
