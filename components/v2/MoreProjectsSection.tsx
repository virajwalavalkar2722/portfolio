"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const MORE_PROJECTS = [
  {
    id: 5,
    title: "AegisAPI",
    subtitle: "AI Security Platform",
    description: "AI-powered platform that discovers stale APIs, detects anomalies, and prioritizes risks.",
    tech: ["Python", "ML", "Isolation Forest", "Graph Analysis"],
    image: "/images/projects/14.jpg",
    link: "https://github.com/Viraj2722/Aegis-API",
  },
  {
    id: 6,
    title: "EVAL-EZ",
    subtitle: "Assignment Management",
    description: "Role-based platform for teachers and students to manage, submit, and grade assignments.",
    tech: ["Next.js", "Drizzle ORM", "PostgreSQL", "NextAuth"],
    image: "/images/projects/11.png",
    link: "https://evalez.netlify.app/",
  },
  {
    id: 7,
    title: "ERP System",
    subtitle: "Modular Business Management",
    description: "Java-based ERP with inventory, sales, and role-based access control using MVC architecture.",
    tech: ["Java", "JSP", "Servlets", "MySQL"],
    image: "/images/projects/9.png",
    link: "https://github.com/Viraj2722/erp-system",
  },
  {
    id: 8,
    title: "Polyzon",
    subtitle: "Blockchain E-commerce",
    description: "Smart contract deployed on Polygon for secure, responsive blockchain-based e-commerce.",
    tech: ["Next.js", "Polygon", "Web3.js"],
    image: "/images/projects/2.png",
    link: "https://polyzon.vercel.app/",
  },
  {
    id: 9,
    title: "SolFit",
    subtitle: "Blockchain Fitness App",
    description: "Solana-based fitness challenge app with on-chain reward distribution and step-count validation.",
    tech: ["React Native", "Rust", "Anchor", "Solana"],
    image: "/images/projects/12.png",
    link: "https://github.com/xydv/solfit",
  },
  {
    id: 10,
    title: "Grilli Restaurant",
    subtitle: "Restaurant Website",
    description: "Stylish restaurant website with elegant UI featuring menu, reservations, and customer reviews.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/images/projects/7.png",
    link: "https://viraj2722.github.io/grilli/",
  },
];

const inView = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function MoreProjectsSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="explorations"
      className="py-16 md:py-24"
      style={{ background: "hsl(0 0% 4%)", borderTop: "1px solid hsl(0 0% 10%)" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          variants={inView}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px" style={{ background: "hsl(0 0% 12%)" }} />
              <span
                className="text-xs uppercase tracking-[0.3em]"
                style={{ color: "hsl(0 0% 53%)", fontFamily: "'Inter', sans-serif" }}
              >
                Explorations
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl"
              style={{ fontFamily: "'Instrument Serif', serif", color: "hsl(0 0% 96%)" }}
            >
              More{" "}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}>
                projects
              </em>
            </h2>
            <p
              className="mt-3 text-sm md:text-base"
              style={{ color: "hsl(0 0% 53%)", fontFamily: "'Inter', sans-serif" }}
            >
              Other projects spanning blockchain, AI, mobile, and web.
            </p>
          </div>

          <div className="relative group gradient-border-ring rounded-full hidden md:inline-flex">
            <a
              href="https://github.com/Viraj2722"
              target="_blank"
              rel="noopener noreferrer"
              className="relative rounded-full text-sm px-6 py-2.5 inline-flex items-center gap-2"
              style={{
                border: "1px solid hsl(0 0% 12%)",
                color: "hsl(0 0% 96%)",
                background: "hsl(0 0% 4%)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              GitHub Profile →
            </a>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MORE_PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              variants={inView}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.07 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-square max-w-full"
              style={{
                background: "hsl(0 0% 8%)",
                border: "1px solid hsl(0 0% 12%)",
              }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => window.open(project.link, "_blank")}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Always-on bottom gradient */}
              <div
                className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(10,10,10,0.95) 0%, transparent 100%)",
                }}
              />

              {/* Hover overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300 backdrop-blur-sm"
                style={{
                  background: "rgba(10,10,10,0.6)",
                  opacity: hovered === project.id ? 1 : 0,
                }}
              />

              {/* Card content */}
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <span
                  className="text-[10px] uppercase tracking-[0.2em] mb-1 block"
                  style={{ color: "hsl(0 0% 53%)", fontFamily: "'Inter', sans-serif" }}
                >
                  {project.subtitle}
                </span>
                <h3
                  className="text-lg md:text-xl mb-2"
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontStyle: "italic",
                    color: "hsl(0 0% 96%)",
                  }}
                >
                  {project.title}
                </h3>

                {/* Tech tags + arrow on hover */}
                <div
                  className="flex flex-wrap gap-1.5 mt-2 transition-all duration-300"
                  style={{
                    opacity: hovered === project.id ? 1 : 0,
                    transform: hovered === project.id ? "translateY(0)" : "translateY(6px)",
                  }}
                >
                  {project.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-[10px] px-2 py-0.5 rounded-full"
                      style={{
                        background: "rgba(255,255,255,0.08)",
                        color: "hsl(0 0% 75%)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Top-right arrow on hover */}
              <div
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                style={{
                  background: "rgba(137,170,204,0.9)",
                  opacity: hovered === project.id ? 1 : 0,
                  transform: hovered === project.id ? "scale(1)" : "scale(0.7)",
                }}
              >
                <span style={{ color: "white", fontSize: "14px" }}>↗</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
