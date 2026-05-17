"use client";

import { motion } from "framer-motion";

const TECH_ROW_1 = [
  { name: "React",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
  { name: "Next.js",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "Node.js",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "TypeScript",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "Python",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "Java",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
  { name: "Flutter",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
  { name: "Go",          icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg" },
  { name: "AWS",         icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
  { name: "Docker",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "MongoDB",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
  { name: "PostgreSQL",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
];

const TECH_ROW_2 = [
  { name: "JavaScript",  icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "Tailwind",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Redis",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" },
  { name: "MySQL",       icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
  { name: "Firebase",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
  { name: "Git",         icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "Dart",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg" },
  { name: "Rust",        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg" },
  { name: "Solana",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/solidity/solidity-original.svg" },
  { name: "Supabase",    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" },
  { name: "Postman",     icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
  { name: "GitHub",      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
];

function TechChip({ name, icon }: { name: string; icon: string }) {
  return (
    <div
      className="flex items-center gap-2.5 px-4 py-2.5 rounded-full flex-shrink-0"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(4px)",
      }}
    >
      <img
        src={icon}
        alt={name}
        width={20}
        height={20}
        className="w-5 h-5 object-contain"
        style={{ filter: "brightness(0.9)" }}
        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
      />
      <span
        className="text-xs font-medium whitespace-nowrap"
        style={{ color: "hsl(0 0% 65%)", fontFamily: "'Inter', sans-serif", letterSpacing: "0.02em" }}
      >
        {name}
      </span>
    </div>
  );
}

function MarqueeRow({ items, direction }: { items: typeof TECH_ROW_1; direction: "left" | "right" }) {
  const doubled = [...items, ...items]; // duplicate for seamless loop
  return (
    <div className="overflow-hidden w-full">
      <div className={direction === "left" ? "tech-marquee-left" : "tech-marquee-right"}
        style={{ display: "flex", gap: "12px", width: "max-content" }}
      >
        {doubled.map((tech, i) => (
          <TechChip key={`${tech.name}-${i}`} name={tech.name} icon={tech.icon} />
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section
      className="relative py-14 md:py-20 overflow-hidden"
      style={{ background: "hsl(0 0% 4%)" }}
    >
      {/* Subtle top/bottom fades */}
      <div
        className="absolute inset-x-0 top-0 h-20 pointer-events-none z-10"
        style={{ background: "linear-gradient(to bottom, hsl(0 0% 4%) 0%, transparent 100%)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-20 pointer-events-none z-10"
        style={{ background: "linear-gradient(to top, hsl(0 0% 4%) 0%, transparent 100%)" }}
      />
      {/* Left/right edge fades */}
      <div
        className="absolute inset-y-0 left-0 w-24 pointer-events-none z-10"
        style={{ background: "linear-gradient(to right, hsl(0 0% 4%) 0%, transparent 100%)" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-24 pointer-events-none z-10"
        style={{ background: "linear-gradient(to left, hsl(0 0% 4%) 0%, transparent 100%)" }}
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 mb-10"
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="w-8 h-px" style={{ background: "hsl(0 0% 14%)" }} />
          <span
            className="text-xs uppercase tracking-[0.3em]"
            style={{ color: "hsl(0 0% 50%)", fontFamily: "'Inter', sans-serif" }}
          >
            Tech Stack
          </span>
        </div>
        <h2
          className="text-3xl md:text-4xl"
          style={{ fontFamily: "'Instrument Serif', serif", color: "hsl(0 0% 96%)" }}
        >
          Tools I build{" "}
          <em style={{ fontStyle: "italic", opacity: 0.5 }}>with</em>
        </h2>
      </motion.div>

      {/* Rows */}
      <div className="flex flex-col gap-3">
        <MarqueeRow items={TECH_ROW_1} direction="left" />
        <MarqueeRow items={TECH_ROW_2} direction="right" />
      </div>
    </section>
  );
}
