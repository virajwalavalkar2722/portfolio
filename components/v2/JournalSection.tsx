"use client";

import { motion } from "framer-motion";
import { Trophy, Package, Medal, Cloud, Award, Code2, Users, ExternalLink } from "lucide-react";

const HIGHLIGHTS = [
  {
    id: 1,
    icon: Trophy,
    iconColor: "#F59E0B",
    iconBg: "rgba(245,158,11,0.1)",
    title: "Best UI/UX Design at HackX 2.0",
    description:
      "Won Best UI/UX Design at a national level hackathon organized by SFIT Mumbai competing against 50 teams.",
    tag: "Hackathon",
    tagColor: "#F59E0B",
    tagBg: "rgba(245,158,11,0.08)",
    date: "Mar 2024",
  },
  {
    id: 2,
    icon: Trophy,
    iconColor: "#89AACC",
    iconBg: "rgba(137,170,204,0.1)",
    title: "Top 30 Teams at KnowCode 3.0",
    description:
      "Ranked among top 30 teams in KnowCode 3.0 hackathon powered by Devfolio and ETHIndia.",
    tag: "Hackathon",
    tagColor: "#89AACC",
    tagBg: "rgba(137,170,204,0.08)",
    date: "Nov 2024",
  },
  {
    id: 3,
    icon: Package,
    iconColor: "#A78BFA",
    iconBg: "rgba(167,139,250,0.1)",
    title: "Published NPM Package: pack-to-vui",
    description:
      "Built and published a reusable React component library with custom hooks and UI components on the NPM registry.",
    tag: "Open Source",
    tagColor: "#A78BFA",
    tagBg: "rgba(167,139,250,0.08)",
    date: "Nov 2024",
    link: "https://www.npmjs.com/package/pack-to-vui",
  },
  {
    id: 4,
    icon: Medal,
    iconColor: "#34D399",
    iconBg: "rgba(52,211,153,0.1)",
    title: "1st Place — SE Project Competition",
    description:
      "Secured first place at SFIT Semester 4 Software Engineering Project Competition for PULP.",
    tag: "Award",
    tagColor: "#34D399",
    tagBg: "rgba(52,211,153,0.08)",
    date: "Apr 2024",
  },
  {
    id: 5,
    icon: Cloud,
    iconColor: "#60A5FA",
    iconBg: "rgba(96,165,250,0.1)",
    title: "Oracle Cloud AI Professional Certified",
    description:
      "Earned Oracle Cloud Infrastructure Generative AI Professional certification covering LLMs, RAG and AI deployment.",
    tag: "Certification",
    tagColor: "#60A5FA",
    tagBg: "rgba(96,165,250,0.08)",
    date: "Jan 2025",
  },
  {
    id: 6,
    icon: Cloud,
    iconColor: "#F97316",
    iconBg: "rgba(249,115,22,0.1)",
    title: "AWS Cloud Practitioner Essentials",
    description:
      "Completed AWS Cloud Practitioner Essentials covering core AWS services, security, and architecture principles.",
    tag: "Certification",
    tagColor: "#F97316",
    tagBg: "rgba(249,115,22,0.08)",
    date: "Jan 2025",
  },
  {
    id: 7,
    icon: Code2,
    iconColor: "#E879F9",
    iconBg: "rgba(232,121,249,0.1)",
    title: "40+ GitHub Repositories",
    description:
      "Built and maintained over 40 repositories showcasing strong full stack development across web, mobile and blockchain.",
    tag: "Development",
    tagColor: "#E879F9",
    tagBg: "rgba(232,121,249,0.08)",
    date: "2024",
    link: "https://github.com/Viraj2722",
  },
  {
    id: 8,
    icon: Users,
    iconColor: "#6EE7B7",
    iconBg: "rgba(110,231,183,0.1)",
    title: "Technical Executive at CSI-SFIT",
    description:
      "Led technical initiatives and managed project based events at the national level as Technical Executive at CSI-SFIT.",
    tag: "Leadership",
    tagColor: "#6EE7B7",
    tagBg: "rgba(110,231,183,0.08)",
    date: "May 2025",
  },
];

export default function JournalSection() {
  return (
    <section id="highlights" className="py-16 md:py-24" style={{ background: "hsl(0 0% 4%)" }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px" style={{ background: "hsl(0 0% 14%)" }} />
              <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "hsl(0 0% 50%)", fontFamily: "'Inter', sans-serif" }}>
                Highlights
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl"
              style={{ fontFamily: "'Instrument Serif', serif", color: "hsl(0 0% 96%)" }}
            >
              Awards and{" "}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}>certifications</em>
            </h2>
            <p className="mt-3 text-sm" style={{ color: "hsl(0 0% 50%)", fontFamily: "'Inter', sans-serif" }}>
              Competitions won, packages published and leadership roles held.
            </p>
          </div>
        </motion.div>

        {/* 2-column grid on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.06, duration: 0.7 }}
                className="group flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid hsl(0 0% 11%)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                  (e.currentTarget as HTMLElement).style.borderColor = "hsl(0 0% 16%)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                  (e.currentTarget as HTMLElement).style.borderColor = "hsl(0 0% 11%)";
                }}
                onClick={() => item.link && window.open(item.link, "_blank")}
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: item.iconBg }}
                >
                  <Icon size={20} style={{ color: item.iconColor }} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{
                        background: item.tagBg,
                        color: item.tagColor,
                        fontFamily: "'Inter', sans-serif",
                        border: `1px solid ${item.tagBg}`,
                      }}
                    >
                      {item.tag}
                    </span>
                    <span
                      className="text-[10px] flex-shrink-0"
                      style={{ color: "hsl(0 0% 38%)", fontFamily: "'Inter', sans-serif" }}
                    >
                      {item.date}
                    </span>
                  </div>
                  <p
                    className="text-sm font-medium truncate"
                    style={{ color: "hsl(0 0% 88%)", fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="text-xs mt-0.5 line-clamp-1 hidden sm:block"
                    style={{ color: "hsl(0 0% 48%)", fontFamily: "'Inter', sans-serif" }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Arrow or link icon */}
                <div className="flex-shrink-0 ml-auto">
                  {item.link ? (
                    <ExternalLink
                      size={14}
                      className="transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: "hsl(0 0% 38%)" }}
                    />
                  ) : (
                    <span
                      className="text-sm transition-transform duration-200 group-hover:translate-x-1 inline-block"
                      style={{ color: "hsl(0 0% 38%)" }}
                    >
                      →
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
