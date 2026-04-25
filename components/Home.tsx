"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  Palette,
  Database,
  Globe,
  Terminal,
  Send,
  Twitter,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Hero3DScene from "@/components/Hero3DScene";
import TypingEffect from "@/components/TypingEffect";
import { useTheme } from "@/components/ThemeProvider";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { CONTACT_EMAIL } from "@/config/site";
import { resumeData } from "@/data/resume";

type ProjectCategory = "web" | "android" | "blogs";

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    success?: boolean;
    message?: string;
  }>({});
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("web");
  const [isNavCompact, setIsNavCompact] = useState(false);
  const { toast } = useToast();

  const projects = [
    {
      id: 1,
      title: "NYAYMITRA - AI Legal Aid Platform",
      description:
        "AI-powered multilingual legal aid platform supporting Hindi, Marathi, and Hinglish with real-time legal category classification and emergency helpline matching.",
      tech: [
        "React.js",
        "Python Flask",
        "Gemini 2.5 Flash API",
        "Firebase",
        "Google Maps API",
      ],
      demo: "",
      code: "https://github.com/Viraj2722/NyayMitra",
      image: "/images/projects/13.webp",
      category: "web",
    },
    {
      id: 15,
      title: "AegisAPI - AI Security for APIs",
      description:
        "AI-powered platform that discovers stale or undocumented APIs, detects anomalies in API behavior, and prioritizes risks using automated security analysis.",
      tech: [
        "Python",
        "Machine Learning",
        "Isolation Forest",
        "API Security",
        "Graph Analysis",
      ],
      demo: "",
      code: "https://github.com/Viraj2722/Aegis-API",
      image: "/images/projects/14.jpg",
      category: "web",
    },
    {
      id: 2,
      title: "Aeromen Clothing - E-commerce Platform",
      description:
        "An e-commerce website with an admin portal, optimized backend, AWS integration, and secure product/order management.",
      tech: [
        "Next.js",
        "Node.js",
        "AWS S3",
        "DynamoDB",
        "CDN",
        "Tailwind CSS",
        "Freelance",
      ],
      demo: "https://www.aeromenclothing.com/",
      code: "https://github.com/Viraj2722/aeromen-website",
      image: "/images/projects/10.png",
      category: "web",
    },
    {
      id: 3,
      title: "Pulp - A code/text sharing platform",
      description:
        "A streamlined platform for sharing, collaborating, and managing text or code effortlessly.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS","Drizzle ORM"],
      demo: "https://pulpx.vercel.app/",
      code: "https://github.com/Viraj2722/pulp",
      image: "/images/projects/1.png",
      category: "web",
    },
    {
      id: 4,
      title: "ERP System - Modular Business Management",
      description:
        "A Java-based ERP system for inventory, sales, and user role management with role-based access control and MVC architecture.",
      tech: ["Java", "JSP", "Servlets", "MySQL", "JDBC", "HTML/CSS"],
      demo: "",
      code: "https://github.com/Viraj2722/erp-system",
      image: "/images/projects/9.png",
      category: "web",
    },
    {
      id: 5,
      title: "EVAL-EZ - Assignment Management Platform",
      description:
        "A role-based web app for teachers and students to manage, submit, and grade assignments securely.",
      tech: [
        "Next.js",
        "Drizzle ORM",
        "PostgreSQL",
        "NextAuth",
        "Tailwind CSS",
      ],
      demo: "https://evalez.netlify.app/",
      code: "https://github.com/Viraj2722/eval-ease",
      image: "/images/projects/11.png",
      category: "web",
    },
    {
      id: 6,
      title: "SkyScan - AI Billboard Detection App",
      description:
        "A Flutter-based mobile app using AI/ML for detecting and reporting billboards with real-time gamification and leaderboards.",
      tech: [
        "Flutter",
        "Dart",
        "FastAPI",
        "Next.js",
        "Supabase",
        "Tailwind CSS",
      ],
      demo: "",
      code: "https://github.com/Viraj2722/skyscan",
      image: "",
      category: "android",
    },
    {
      id: 7,
      title: "Polyzon - E-commerce Application",
      description:
        "Smart contract deployed on polygon for secure and responsive blockchain based e-commerce platforms.",
      tech: ["Next.js", "Polygon", "Web3.js"],
      demo: "https://polyzon.vercel.app/",
      code: "https://github.com/Viraj2722/Polyzon",
      image: "/images/projects/2.png",
      category: "web",
    },
    {
      id: 8,
      title: "Product Management Web app",
      description:
        "Comprehensive product management app with full CRUD functionality for seamless data operations.",
      tech: ["React", "Node.js", "MongoDB", "Express.js"],
      demo: "https://productmanagement-ws21.onrender.com/",
      code: "https://github.com/Viraj2722/product-management-webapp",
      image: "/images/projects/4.png",
      category: "web",
    },
    {
      id: 9,
      title: "Portfolio Website",
      description:
        "A modern portfolio built with React.js, Tailwind CSS, and Framer Motion to highlight my work and skills.",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
      demo: "https://portfoliov-five.vercel.app/",
      code: "https://github.com/Viraj2722/my-portfolio",
      image: "/images/projects/3.png",
      category: "web",
    },
    {
      id: 10,
      title: "Grilli - A Restaurant website",
      description:
        "Stylish restaurant website with elegant UI featuring menu, reservations, and customer reviews.",
      tech: ["HTML", "CSS", "JavaScript"],
      demo: "https://viraj2722.github.io/grilli/",
      code: "https://github.com/Viraj2722/grilli",
      image: "/images/projects/7.png",
      category: "web",
    },
    {
      id: 11,
      title: "Adex - Agency Website",
      description:
        "Modern responsive website for digital agencies with services, portfolio, and testimonials sections.",
      tech: ["HTML", "CSS", "JavaScript"],
      demo: "https://viraj2722.github.io/agency-website/",
      code: "https://github.com/Viraj2722/agency-website",
      image: "/images/projects/6.png",
      category: "web",
    },
    {
      id: 12,
      title: "Eduweb - E-learning Platform",
      description:
        "Interactive educational platform with responsive design, engaging UI, and dynamic content for learning.",
      tech: ["HTML", "CSS", "JavaScript"],
      demo: "https://viraj2722.github.io/eduweb/",
      code: "https://github.com/Viraj2722/eduweb",
      image: "/images/projects/5.png",
      category: "web",
    },
    {
      id: 13,
      title: "IoT Weather Station Blog",
      description:
        "Technical blog on building IoT weather station using Raspberry Pi with sensor integration guide.",
      tech: ["Deno", "MDX", "IoT"],
      demo: "https://viraj.deno.dev/",
      code: "https://github.com/Viraj2722/Blog-MDX",
      image: "/images/projects/8.png",
      category: "blogs",
    },
    {
      id: 14,
      title: "Solfit - Blockchain-Powered Fitness Accountability Platform",
      description:
        "A Solana-based fitness challenge app where users join step-count challenges with on-chain reward distribution using smart contracts. Ensures transparency and fairness through cryptographic validation and decentralized management.",
      tech: [
        "React Native",
        "Rust",
        "Anchor",
        "Solana",
        "Google Fit API",
        "Health Connect",
      ],
      demo: "",
      code: "https://github.com/xydv/solfit",
      image: "/images/projects/12.png",
      category: "android",
    },
  ];

  const projectTabs: { id: ProjectCategory; label: string }[] = [
    { id: "web", label: "Web" },
    { id: "android", label: "Android" },
    { id: "blogs", label: "Blogs" },
  ];

  const filteredProjects = projects.filter(
    (project) => project.category === activeCategory
  );

  const skills = [
    {
      name: "Languages",
      icon: Code2,
      items: resumeData.skills.languages,
    },
    {
      name: "Frameworks",
      icon: Palette,
      items: resumeData.skills.frameworks,
    },
    {
      name: "Databases",
      icon: Database,
      items: resumeData.skills.databases,
    },
    {
      name: "Tools & Cloud",
      icon: Terminal,
      items: resumeData.skills.tools,
    },
    {
      name: "Blockchain & APIs",
      icon: Globe,
      items: resumeData.skills.blockchainApis,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("📧 Contact form submitted:", formData);
    setIsSubmitting(true);
    setSubmitStatus({});

    try {
      const response = await fetch("https://formspree.io/f/xnnjpzaj", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setSubmitStatus({
          success: true,
          message: "Message sent successfully! I'll get back to you soon.",
        });
        toast({
          title: "Message Sent!",
          description: "Thanks for reaching out. I'll get back to you soon.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus({
          success: false,
          message: "Something went wrong. Please try again later.",
        });
        toast({
          title: "Error",
          description: "Failed to send message. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: "Network error. Please check your connection and try again.",
      });
      toast({
        title: "Network Error",
        description: "Please check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsNavCompact(currentScrollY > 12);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <motion.div
          initial={{ opacity: 1, y: 0, scale: 1 }}
          animate={{
            y: 0,
            scale: 1,
            maxWidth: isNavCompact ? 1024 : 1800,
            borderRadius: isNavCompact ? 999 : 18,
          }}
          transition={{
            type: "spring",
            stiffness: 180,
            damping: 26,
            mass: 0.8,
          }}
          className={`relative mx-auto flex w-full items-center justify-between border border-border/70 bg-background/85 px-5 py-3 shadow-[0_16px_48px_-30px_rgba(0,0,0,0.35)] backdrop-blur-xl ${isNavCompact ? "rounded-full" : "rounded-2xl"}`}
        >
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-base font-semibold tracking-tight"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Viraj
            </motion.button>

            <nav className="hidden md:flex items-center gap-1">
              {[
                { label: "Work", id: "projects" },
                { label: "Experience", id: "experience" },
                { label: "Skills", id: "skills" },
                { label: "Contact", id: "contact" },
              ].map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.08 }}
                  onClick={() => scrollToSection(item.id)}
                  className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-all hover:bg-foreground/5 hover:text-foreground"
                  data-testid={`link-${item.id}`}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <motion.button
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-border/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="h-2 w-2 rounded-full bg-muted-foreground/60" />
              {theme === "dark" ? "Dark" : "Light"}
            </motion.button>
        </motion.div>
      </header>

      <section className="relative min-h-screen flex items-center justify-center pt-32 md:pt-20 px-6 overflow-visible">
        {/* Enhanced animated background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Radial gradient background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />

          {/* Animated gradient orbs */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-primary/30 to-orange-500/30 rounded-full blur-[100px] opacity-50"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-to-l from-orange-500/20 to-primary/20 rounded-full blur-[80px] opacity-60"
          />

          {/* Floating particles - concentrated on right */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-primary/30"
              style={{
                width: Math.random() * 4 + 1 + "px",
                height: Math.random() * 4 + 1 + "px",
                right: `${Math.random() * 50}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 3,
              }}
            />
          ))}

          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                               linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-10 text-left mt-8 md:mt-0 order-1"
            >
              <motion.h1
                initial={{ opacity: 0, scale: 0.8, x: 100 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                  ease: "easeOut",
                }}
                className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6"
              >
                Hi, I'm{" "}
                <span className="text-primary bg-clip-text bg-gradient-to-r from-primary to-orange-500">
                  Viraj Walavalkar
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.1, delay: 0.1 }}
                className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 md:mb-12"
              >
                <TypingEffect
                  text="Building smooth experiences with code & design"
                  delay={6}
                  speed={8}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 md:gap-4"
              >
                <Button
                  size="lg"
                  onClick={() => scrollToSection("projects")}
                  data-testid="button-view-projects"
                  className="group relative overflow-hidden w-full sm:w-auto"
                >
                  <span className="relative z-10">View Projects</span>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-orange-500 to-primary"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() =>
                    window.open(
                      "https://docs.google.com/document/d/1V2cbl3fZxxijnrOiWFsGH1_dkbmNpnyXdUfaE9MlxGs/edit?tab=t.0",
                      "_blank"
                    )
                  }
                  data-testid="button-resume"
                  className="relative group overflow-hidden w-full sm:w-auto"
                >
                  <span className="relative z-10">View Resume</span>
                  <motion.div
                    className="absolute inset-0 bg-primary/10"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection("contact")}
                  data-testid="button-contact"
                  className="relative group overflow-hidden w-full sm:w-auto"
                >
                  <span className="relative z-10">Contact Me</span>
                  <motion.div
                    className="absolute inset-0 bg-primary/10"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="flex items-center gap-4 mt-8 md:mt-12"
              >
                <motion.a
                  href="https://github.com/Viraj2722"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-github"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Github className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="https://linkedin.com/in/viraj-walavalkar"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-linkedin"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Linkedin className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="http://x.com/WalavalkarViraj"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-twitter"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Twitter className="w-6 h-6" />
                </motion.a>
                <motion.a
                  href="https://instagram.com/_viiiraj_"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-instagram"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  whileHover={{ scale: 1.2, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Instagram className="w-6 h-6" />
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right side - 3D Scene positioned lower */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] mt-12 md:mt-0 lg:mt-16 order-2"
            >
              {/* Enhanced glow effect */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-gradient-radial from-primary/30 via-orange-500/20 to-transparent blur-3xl"
              />

              {/* Comet effect around 3D scene */}
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 opacity-20"
              >
                <div className="absolute top-0 left-1/2 w-1 h-20 bg-gradient-to-b from-primary to-transparent blur-sm" />
                <div className="absolute bottom-0 right-1/2 w-1 h-20 bg-gradient-to-t from-orange-500 to-transparent blur-sm" />
              </motion.div>

              <div className="relative z-10 h-full flex items-center justify-center">
                <Hero3DScene />
              </div>

              {/* Orbiting particles */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`orbit-${i}`}
                  className="absolute w-3 h-3 bg-primary rounded-full"
                  style={{
                    top: "50%",
                    left: "50%",
                  }}
                  animate={{
                    rotate: 360,
                    x: [0, 150 * Math.cos((i * 120 * Math.PI) / 180), 0],
                    y: [0, 150 * Math.sin((i * 120 * Math.PI) / 180), 0],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.5,
                  }}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section id="about" className="py-32 px-6 bg-card/20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
              About Me
            </h2>

            <Card className="p-8 md:p-12 relative overflow-hidden hover-elevate">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />

              <div className="relative flex flex-col md:flex-row items-center gap-8">
                <Avatar className="w-32 h-32 border-2 border-primary">
                  <AvatarFallback className="text-3xl bg-primary/20">
                    VW
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 text-center md:text-left">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                    I’m a full-stack developer crafting immersive,
                    high-performance web experiences that blend clean code with
                    modern design. Skilled in <strong>Next.js</strong>,{" "}
                    <strong>React</strong>, <strong>TypeScript</strong>, and
                    cutting-edge web tech, I build scalable applications that
                    feel fast, fluid, and intuitive.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Beyond the code, I’m constantly exploring new design
                    languages, contributing to open-source projects, and
                    experimenting with <strong>3D visuals, motion,</strong> and{" "}
                    <strong>AI-driven interfaces</strong> pushing what’s
                    possible on the web.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            Featured Projects
          </motion.h2>

          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-muted rounded-full p-1">
              {projectTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-6 py-2 text-sm font-medium rounded-full transition-all ${activeCategory === tab.id
                    ? "bg-background text-foreground shadow"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                  data-testid={`tab-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <Card
                    className="p-6 h-full flex flex-col hover-elevate group"
                    data-testid={`card-project-${project.id}`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-md" />

                    <div className="relative flex-1">
                      <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 rounded-md mb-4 flex items-center justify-center overflow-hidden">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Code2 className="w-12 h-12 text-primary/40" />
                        )}
                      </div>

                      <h3 className="text-xl font-semibold mb-2">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 text-sm">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 mt-auto">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => window.open(project.demo, "_blank")}
                        data-testid={`button-demo-${project.id}`}
                      >
                        Live Demo
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="flex-1"
                        onClick={() => window.open(project.code, "_blank")}
                        data-testid={`button-code-${project.id}`}
                      >
                        View Code
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2 }}
              >
                <Card
                  className="p-10 text-center flex flex-col items-center justify-center gap-4"
                  data-testid="card-project-empty"
                >
                  <h3 className="text-2xl font-semibold">
                    Projects coming soon
                  </h3>
                  <p className="text-muted-foreground max-w-sm">
                    I&apos;m currently working on exciting {activeCategory} ideas.
                    Check back shortly to explore them.
                  </p>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section id="experience" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            Experience
          </motion.h2>

          <div className="space-y-6">
            {resumeData.experience.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 hover-elevate">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold mb-1">{exp.position}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">{exp.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{exp.period}</p>
                      {exp.link && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline text-xs"
                        >
                          View Certificate →
                        </a>
                      )}
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.description.map((desc) => (
                      <li key={desc} className="text-muted-foreground flex items-start gap-3">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-32 px-6 bg-card/20">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            Skills & Expertise
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card
                  className="p-8 hover-elevate group"
                  data-testid={`card-skill-${skill.name.toLowerCase()}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-4 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <skill.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold">{skill.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-2 text-sm bg-muted text-muted-foreground rounded-md hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
              Get In Touch
            </h2>
            <p className="text-muted-foreground text-center mb-12">
              Have a project in mind? Let's create something amazing together.
            </p>

            <Card className="p-8">
              {submitStatus.message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mb-6 p-4 rounded-lg ${submitStatus.success
                    ? "bg-green-500/10 text-green-500 border border-green-500/20"
                    : "bg-red-500/10 text-red-500 border border-red-500/20"
                    }`}
                >
                  {submitStatus.message}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your name"
                    required
                    data-testid="input-name"
                    className="transition-all focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="your.email@example.com"
                    required
                    data-testid="input-email"
                    className="transition-all focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium mb-2"
                  >
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="How can I help you?"
                    required
                    data-testid="input-subject"
                    className="transition-all focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about your project..."
                    rows={5}
                    required
                    data-testid="input-message"
                    className="transition-all focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full group"
                    disabled={isSubmitting}
                    data-testid="button-submit"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                </motion.div>
              </form>
            </Card>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Viraj Walavalkar. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-6 mt-4">
            <a
              href="https://github.com/Viraj2722"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/viraj-walavalkar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com/WalavalkarViraj"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/_viiiraj_"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
