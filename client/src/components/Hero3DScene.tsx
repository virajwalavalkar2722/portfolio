"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero3DScene() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMounted, setIsMounted] = useState(false);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [codeLines] = useState([
    "const Portfolio = () => {",
    "  return (",
    "    <Experience>",
    '      <Creativity spark="high" />',
    '      <Innovation drivenBy="curiosity" />',
    '      <Code quality="clean" />',
    '      <Vision scale="global" />',
    "    </Experience>",
    "  ) };",
  ]);

  useEffect(() => {
    setIsMounted(true);

    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    updateViewport();

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", updateViewport);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="relative w-full min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-visible">
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255, 119, 0, 0.15), transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary rounded-full"
          initial={{
            x: Math.random() * viewport.width,
            y: Math.random() * viewport.height,
            opacity: 0,
          }}
          animate={{
            y: [null, Math.random() * viewport.height],
            x: [null, Math.random() * viewport.width],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <motion.div
        className="relative z-10 w-full max-w-2xl mx-auto"
        style={{
          transform: `perspective(1000px) rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg)`,
          transformOrigin: "center",
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="relative bg-card/40 backdrop-blur-xl border border-primary/20 rounded-md p-8 shadow-2xl">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 rounded-md blur-sm opacity-30" />

          <div className="relative space-y-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-muted-foreground text-sm font-mono">
                portfolio.tsx
              </span>
            </div>

            {codeLines.map((line, index) => (
              <motion.div
                key={index}
                className="font-mono text-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="text-muted-foreground mr-4">{index + 1}</span>
                <span className="text-foreground">{line}</span>
              </motion.div>
            ))}

            <motion.div
              className="inline-block w-2 h-4 bg-primary ml-2"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </div>

          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
        </div>
      </motion.div>
    </div>
  );
}
