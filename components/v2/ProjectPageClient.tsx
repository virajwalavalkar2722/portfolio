"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, CheckCircle2, Lightbulb, Users, Calendar, Code2 } from "lucide-react";

interface ProjectData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  link: string;
  liveLink: string;
  heroImage: string;
  images: string[];
  tech: string[];
  overview: string;
  impact: string[];
  role: string;
  duration: string;
  team: string;
  challenge: string;
}

export default function ProjectPageClient({ project }: { project: ProjectData }) {
  return (
    <div
      style={{ background: "hsl(0 0% 4%)", color: "hsl(0 0% 96%)", fontFamily: "'Inter', sans-serif", minHeight: "100vh" }}
    >
      {/* Top nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4"
        style={{ background: "rgba(10,10,10,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid hsl(0 0% 10%)" }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm transition-colors duration-150"
          style={{ color: "hsl(0 0% 55%)", fontFamily: "'Inter', sans-serif" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(0 0% 90%)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "hsl(0 0% 55%)")}
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        <div className="flex items-center gap-3">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-full transition-all duration-200"
              style={{
                background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
                color: "white",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <ExternalLink size={13} />
              Live Site
            </a>
          )}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-full transition-all duration-200"
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "hsl(0 0% 80%)",
              border: "1px solid hsl(0 0% 14%)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            <Github size={13} />
            GitHub
          </a>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden mt-[57px]">
        {project.heroImage ? (
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.55)" }}
          />
        ) : (
          /* Gradient placeholder — same style as homepage card */
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(135deg, #0f1923 0%, #1a2a3a 50%, #0b1520 100%)" }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(137,170,204,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(137,170,204,0.3) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="text-6xl md:text-8xl font-display italic opacity-10"
                style={{ fontFamily: "'Instrument Serif', serif", color: "#89AACC" }}
              >
                {project.title}
              </span>
            </div>
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, hsl(0 0% 4%) 0%, transparent 60%)" }}
        />
        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-16 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-xs uppercase tracking-[0.3em] mb-3"
              style={{ color: "hsl(0 0% 50%)", fontFamily: "'Inter', sans-serif" }}
            >
              {project.number} — {project.category}
            </p>
            <h1
              className="text-4xl md:text-6xl lg:text-7xl leading-tight"
              style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
            >
              {project.title}
            </h1>
            <p className="mt-2 text-base md:text-lg" style={{ color: "hsl(0 0% 55%)" }}>
              {project.subtitle}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 md:px-10 py-16">
        {/* Meta row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 p-6 rounded-2xl"
          style={{ background: "hsl(0 0% 7%)", border: "1px solid hsl(0 0% 11%)" }}
        >
          {[
            { icon: Calendar, label: "Year", value: project.year },
            { icon: Users, label: "Team", value: project.team },
            { icon: Code2, label: "Role", value: project.role },
            { icon: Calendar, label: "Duration", value: project.duration },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <Icon size={13} style={{ color: "hsl(0 0% 40%)" }} />
                <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "hsl(0 0% 40%)", fontFamily: "'Inter', sans-serif" }}>
                  {label}
                </span>
              </div>
              <span className="text-sm" style={{ color: "hsl(0 0% 85%)", fontFamily: "'Inter', sans-serif" }}>
                {value}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-14"
        >
          <h2
            className="text-2xl md:text-3xl mb-5"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
          >
            Overview
          </h2>
          <p
            className="text-base leading-relaxed"
            style={{ color: "hsl(0 0% 60%)", fontFamily: "'Inter', sans-serif", lineHeight: 1.85 }}
          >
            {project.overview}
          </p>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mb-14"
        >
          <h2
            className="text-2xl md:text-3xl mb-5"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
          >
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-sm px-4 py-2 rounded-full"
                style={{
                  background: "rgba(137,170,204,0.08)",
                  color: "#89AACC",
                  border: "1px solid rgba(137,170,204,0.15)",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mb-14"
        >
          <h2
            className="text-2xl md:text-3xl mb-6"
            style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
          >
            Key Impact
          </h2>
          <div className="flex flex-col gap-3">
            {project.impact.map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5" style={{ color: "#89AACC" }} />
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "hsl(0 0% 65%)", fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
                >
                  {point}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Challenge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mb-16 p-7 rounded-2xl"
          style={{ background: "rgba(137,170,204,0.04)", border: "1px solid rgba(137,170,204,0.12)" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb size={18} style={{ color: "#89AACC" }} />
            <h3
              className="text-lg"
              style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "hsl(0 0% 90%)" }}
            >
              The Challenge
            </h3>
          </div>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "hsl(0 0% 58%)", fontFamily: "'Inter', sans-serif", lineHeight: 1.8 }}
          >
            {project.challenge}
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-wrap gap-4"
        >
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
                color: "white",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <ExternalLink size={15} />
              View Live Site
            </a>
          )}
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105"
            style={{
              background: "transparent",
              color: "hsl(0 0% 80%)",
              border: "1px solid hsl(0 0% 15%)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            <Github size={15} />
            View on GitHub
          </a>
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm transition-all duration-200"
            style={{
              color: "hsl(0 0% 50%)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            <ArrowLeft size={15} />
            All Projects
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
