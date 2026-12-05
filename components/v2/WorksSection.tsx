"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Category = "All" | "Web App" | "Backend" | "Mobile" | "AI / ML" | "Blockchain";

const PROJECTS = [
  {
    id: "nyaymitra",
    number: "01",
    title: "NyayMitra",
    subtitle: "AI Legal Aid Platform",
    tech: ["Next.js", "Python Flask", "Gemini 2.5", "Firebase", "Google Maps API"],
    image: "/images/projects/13.webp",
    link: "https://nyay-mitraa.vercel.app",
    categories: ["Web App", "AI / ML"] as Category[],
    span: 7,
    year: "2025",
  },
  {
    id: "flowforge",
    number: "02",
    title: "FlowForge",
    subtitle: "Workflow Orchestration Engine",
    tech: ["Java 21", "Spring Boot 4", "PostgreSQL", "Next.js"],
    image: "/images/projects/flowforge.svg",
    link: "https://github.com/Viraj2722/FlowForge",
    categories: ["Backend", "Web App"] as Category[],
    span: 5,
    year: "2026",
  },
  {
    id: "aeromen",
    number: "03",
    title: "Aeromen Clothing",
    subtitle: "Live Ecommerce Platform",
    tech: ["Next.js", "Node.js", "AWS S3", "DynamoDB", "CDN"],
    image: "/images/projects/10.png",
    link: "https://www.aeromenclothing.com/",
    categories: ["Web App"] as Category[],
    span: 5,
    year: "2025",
  },
  {
    id: "reimburseflow",
    number: "04",
    title: "ReimburseFlow",
    subtitle: "Expense Approval Workflow",
    tech: ["Next.js 16", "Supabase", "TypeScript", "OCR"],
    image: "/images/projects/reimburseflow.svg",
    link: "https://github.com/Viraj2722/ReimburseFlow",
    categories: ["Web App"] as Category[],
    span: 5,
    year: "2026",
  },
  {
    id: "pulp",
    number: "05",
    title: "PULP",
    subtitle: "Code and Text Sharing",
    tech: ["Next.js", "Golang", "Redis", "TypeScript"],
    image: "/images/projects/1.png",
    link: "https://pulpx.vercel.app/",
    categories: ["Web App"] as Category[],
    span: 5,
    year: "2023",
  },
  {
    id: "aegisapi",
    number: "06",
    title: "AegisAPI",
    subtitle: "AI API Security Platform",
    tech: ["Python", "Machine Learning", "Isolation Forest", "Graph Analysis"],
    image: "/images/projects/14.jpg",
    link: "https://github.com/Viraj2722/Aegis-API",
    categories: ["Web App", "AI / ML"] as Category[],
    span: 7,
    year: "2025",
  },
  {
    id: "aksharaya",
    number: "07",
    title: "Aksharaya",
    subtitle: "Headless CMS Website",
    tech: ["Next.js 16", "WordPress API", "TypeScript", "Framer Motion"],
    image: "/images/projects/aksharaya.svg",
    link: "https://aksharaya-phi.vercel.app",
    categories: ["Web App"] as Category[],
    span: 5,
    year: "2026",
  },
  {
    id: "erp",
    number: "08",
    title: "ERP System",
    subtitle: "Enterprise Management Platform",
    tech: ["Java", "JSP", "Servlets", "MySQL"],
    image: "/images/projects/9.png",
    link: "https://github.com/Viraj2722/erp-system",
    categories: ["Web App"] as Category[],
    span: 5,
    year: "2024",
  },
  {
    id: "evalez",
    number: "09",
    title: "EVAL EZ",
    subtitle: "Education Assignment Platform",
    tech: ["Next.js", "Drizzle ORM", "PostgreSQL", "NextAuth"],
    image: "/images/projects/11.png",
    link: "https://evalez.netlify.app/",
    categories: ["Web App"] as Category[],
    span: 7,
    year: "2025",
  },
  {
    id: "finance-api",
    number: "10",
    title: "Finance Dashboard API",
    subtitle: "Role Based Analytics API",
    tech: ["Fastify", "Prisma", "PostgreSQL", "Zod"],
    image: "/images/projects/finance-api.svg",
    link: "https://github.com/Viraj2722/finance-dashboard-api",
    categories: ["Backend"] as Category[],
    span: 5,
    year: "2026",
  },
  {
    id: "weather-chat",
    number: "11",
    title: "Weather Chat",
    subtitle: "Streaming AI Chat Interface",
    tech: ["Next.js 14", "TypeScript", "Streaming", "Tailwind CSS"],
    image: "/images/projects/weather-chat.svg",
    link: "https://weather-chat-app-nu.vercel.app",
    categories: ["Web App", "AI / ML"] as Category[],
    span: 5,
    year: "2026",
  },
  {
    id: "gig-tasks",
    number: "12",
    title: "Gig Task Manager",
    subtitle: "Flutter Task Management App",
    tech: ["Flutter", "Firebase", "BLoC", "Firestore"],
    image: "/images/projects/gig-tasks.svg",
    link: "https://github.com/Viraj2722/gig_task_manager-app",
    categories: ["Mobile"] as Category[],
    span: 5,
    year: "2026",
  },
  {
    id: "faq-ir",
    number: "13",
    title: "FAQ Retrieval Engine",
    subtitle: "Information Retrieval System",
    tech: ["Python", "TF-IDF", "NLTK", "Streamlit"],
    image: "/images/projects/faq-ir.svg",
    link: "https://github.com/Viraj2722/IR_mini_project",
    categories: ["AI / ML"] as Category[],
    span: 5,
    year: "2025",
  },
  {
    id: "cancer-ml",
    number: "14",
    title: "Diagnosis ML App",
    subtitle: "Breast Cancer Prediction App",
    tech: ["Python", "scikit-learn", "Streamlit", "pandas"],
    image: "/images/projects/cancer-ml.svg",
    link: "https://github.com/Viraj2722/ML_mini_project",
    categories: ["AI / ML"] as Category[],
    span: 5,
    year: "2025",
  },
  {
    id: "eduweb",
    number: "15",
    title: "EduWeb",
    subtitle: "Education Platform Website",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/images/projects/5.png",
    link: "https://github.com/Viraj2722/eduweb",
    categories: ["Web App"] as Category[],
    span: 5,
    year: "2023",
  },
  {
    id: "grilli",
    number: "16",
    title: "Grilli",
    subtitle: "Restaurant Landing Page",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/images/projects/7.png",
    link: "https://viraj2722.github.io/grilli/",
    categories: ["Web App"] as Category[],
    span: 7,
    year: "2024",
  },
  {
    id: "polyzon",
    number: "17",
    title: "Polyzon",
    subtitle: "Blockchain Ecommerce",
    tech: ["Next.js", "Polygon", "Web3.js"],
    image: "/images/projects/2.png",
    link: "https://polyzon.vercel.app/",
    categories: ["Web App", "Blockchain"] as Category[],
    span: 5,
    year: "2024",
  },
  {
    id: "skyscan",
    number: "18",
    title: "SkyScan",
    subtitle: "Mobile Billboard Detection App",
    tech: ["Flutter", "FastAPI", "Next.js", "Supabase"],
    image: null,
    link: "https://github.com/Viraj2722/skyscan",
    categories: ["Mobile"] as Category[],
    span: 7,
    year: "2025",
    gradientBg: "linear-gradient(135deg, #0f1923 0%, #1a2a3a 40%, #0d1b2a 100%)",
  },
  {
    id: "solfit",
    number: "19",
    title: "SolFit",
    subtitle: "Blockchain Fitness App",
    tech: ["React Native", "Rust", "Anchor", "Solana"],
    image: "/images/projects/4.png",
    link: "https://github.com/xydv/solfit",
    categories: ["Mobile", "Blockchain"] as Category[],
    span: 5,
    year: "2024",
  },
];

const CATEGORIES: Category[] = ["All", "Web App", "Backend", "Mobile", "AI / ML", "Blockchain"];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export default function WorksSection() {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  return (
    <section id="works" className="py-16 md:py-24" style={{ background: "hsl(0 0% 4%)" }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px" style={{ background: "hsl(0 0% 14%)" }} />
              <span
                className="text-xs uppercase tracking-[0.3em]"
                style={{ color: "hsl(0 0% 50%)", fontFamily: "'Inter', sans-serif" }}
              >
                Selected Work
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl leading-tight"
              style={{ fontFamily: "'Instrument Serif', serif", color: "hsl(0 0% 96%)" }}
            >
              Featured{" "}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}>
                projects
              </em>
            </h2>
            <p
              className="mt-3 text-sm"
              style={{ color: "hsl(0 0% 50%)", fontFamily: "'Inter', sans-serif" }}
            >
              Web, backend, mobile, AI and blockchain.
            </p>
          </div>

          <a
            href="https://github.com/Viraj2722"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group gradient-border-ring rounded-full hidden md:inline-flex"
          >
            <span
              className="relative rounded-full text-sm px-6 py-2.5 inline-flex items-center gap-2"
              style={{
                border: "1px solid hsl(0 0% 12%)",
                color: "hsl(0 0% 80%)",
                background: "hsl(0 0% 4%)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              All 40+ repos →
            </span>
          </a>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="text-xs px-4 py-2 rounded-full transition-all duration-200"
              style={{
                fontFamily: "'Inter', sans-serif",
                background:
                  activeCategory === cat
                    ? "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)"
                    : "rgba(255,255,255,0.04)",
                color: activeCategory === cat ? "white" : "hsl(0 0% 55%)",
                border:
                  activeCategory === cat
                    ? "1px solid transparent"
                    : "1px solid hsl(0 0% 12%)",
                transform: activeCategory === cat ? "scale(1.02)" : "scale(1)",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 md:grid-cols-12 gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((project, idx) => {
              const spanClass =
                filtered.length === 1
                  ? "md:col-span-12"
                  : filtered.length <= 2
                  ? "md:col-span-6"
                  : idx % 3 === 0
                  ? "md:col-span-7"
                  : "md:col-span-5";

              const isWide = spanClass === "md:col-span-7" || filtered.length <= 2;

              return (
                <motion.div
                  key={project.id}
                  custom={idx}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  className={`group relative rounded-3xl overflow-hidden cursor-pointer col-span-1 ${spanClass} h-[400px] md:h-auto aspect-auto md:aspect-[var(--desktop-aspect)]`}
                  style={{
                    background:
                      (project as any).gradientBg ??
                      (project.image ? "hsl(0 0% 7%)" : "linear-gradient(135deg, #0f1923 0%, #1a2a3a 40%, #0d1b2a 100%)"),
                    border: "1px solid hsl(0 0% 11%)",
                    "--desktop-aspect": isWide ? "16/10" : "4/3",
                  } as React.CSSProperties}
                  onMouseEnter={() => setHovered(project.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => {
                    if (window.innerWidth < 768) {
                      // On mobile, tap toggles the details/tech view instead of immediate redirect
                      setHovered(hovered === project.id ? null : project.id);
                    } else {
                      // On desktop, clicking anywhere routes to details
                      router.push(`/projects/${project.id}`);
                    }
                  }}
                >
                  {/* Image or gradient placeholder */}
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.subtitle} project screenshot`}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    /* No-image placeholder with subtle grid */
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(135deg, #0f1923 0%, #1a2a3a 50%, #0b1520 100%)",
                      }}
                    >
                      <div
                        className="absolute inset-0 opacity-10"
                        style={{
                          backgroundImage:
                            "linear-gradient(rgba(137,170,204,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(137,170,204,0.3) 1px, transparent 1px)",
                          backgroundSize: "40px 40px",
                        }}
                      />
                      {/* Center icon */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className="text-4xl md:text-5xl font-display italic opacity-20"
                          style={{
                            fontFamily: "'Instrument Serif', serif",
                            color: "#89AACC",
                          }}
                        >
                          {project.title}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Halftone */}
                  <div
                    className="absolute inset-0 opacity-[0.15] mix-blend-multiply pointer-events-none"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, #000 1px, transparent 1px)",
                      backgroundSize: "4px 4px",
                    }}
                  />

                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300 backdrop-blur-[2px]"
                    style={{
                      background: "rgba(8,8,8,0.72)",
                      opacity: hovered === project.id ? 1 : 0,
                    }}
                  />

                  {/* Bottom gradient */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(8,8,8,0.97) 0%, transparent 100%)",
                    }}
                  />

                  {/* Year badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="text-[10px] px-2.5 py-1 rounded-full"
                      style={{
                        background: "rgba(255,255,255,0.08)",
                        color: "hsl(0 0% 60%)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {project.year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-0">
                      <div>
                        <span
                          className="text-[10px] uppercase tracking-[0.2em] mb-1 block"
                          style={{
                            color: "hsl(0 0% 50%)",
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          {project.subtitle}
                        </span>
                        <h3
                          className="text-xl md:text-2xl"
                          style={{
                            fontFamily: "'Instrument Serif', serif",
                            fontStyle: "italic",
                            color: "hsl(0 0% 96%)",
                          }}
                        >
                          {project.title}
                        </h3>
                      </div>

                      {/* Details & Live pills on hover */}
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/projects/${project.id}`}
                          onClick={(e) => e.stopPropagation()}
                          className="relative rounded-full overflow-hidden flex-shrink-0"
                          style={{
                            opacity: hovered === project.id ? 1 : 0,
                            transform:
                              hovered === project.id
                                ? "translateX(0)"
                                : "translateX(10px)",
                            transition: "all 0.3s ease",
                          }}
                        >
                          <span
                            className="absolute -inset-[2px] rounded-full"
                            style={{
                              background:
                                "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
                            }}
                          />
                          <span
                            className="relative px-4 py-1.5 rounded-full text-xs font-medium inline-block"
                            style={{
                              background: "hsl(0 0% 96%)",
                              color: "hsl(0 0% 4%)",
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Details ↗
                          </span>
                        </Link>
                        
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="relative rounded-full overflow-hidden flex-shrink-0"
                          style={{
                            opacity: hovered === project.id ? 1 : 0,
                            transform:
                              hovered === project.id
                                ? "translateX(0)"
                                : "translateX(20px)",
                            transition: "all 0.3s ease 0.05s", // slight stagger
                          }}
                        >
                          <span
                            className="absolute inset-0 rounded-full"
                            style={{
                              border: "1px solid rgba(255,255,255,0.2)",
                            }}
                          />
                          <span
                            className="relative px-4 py-1.5 rounded-full text-xs font-medium inline-block transition-colors hover:bg-white/10"
                            style={{
                              background: "transparent",
                              color: "hsl(0 0% 96%)",
                              fontFamily: "'Inter', sans-serif",
                            }}
                          >
                            Live ↗
                          </span>
                        </a>
                      </div>
                    </div>

                    {/* Tech tags on hover */}
                    <div
                      className="flex flex-wrap gap-1.5 mt-3"
                      style={{
                        opacity: hovered === project.id ? 1 : 0,
                        transform:
                          hovered === project.id
                            ? "translateY(0)"
                            : "translateY(8px)",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-2 py-0.5 rounded-full"
                          style={{
                            background: "rgba(255,255,255,0.07)",
                            color: "hsl(0 0% 75%)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                      {project.categories.map((cat) => (
                        <span
                          key={cat}
                          className="text-[10px] px-2 py-0.5 rounded-full"
                          style={{
                            background: "rgba(137,170,204,0.1)",
                            color: "#89AACC",
                            border: "1px solid rgba(137,170,204,0.15)",
                            fontFamily: "'Inter', sans-serif",
                          }}
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
