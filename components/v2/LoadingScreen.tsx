"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = ["Build", "Deploy", "Scale", "Ship"];
const DURATION_MS = 2700;

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / DURATION_MS, 1);
      const current = Math.floor(progress * 100);
      setCount(current);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 500);
        }, 400);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [onComplete]);

  useEffect(() => {
    const stepDuration = DURATION_MS / WORDS.length;
    const interval = setInterval(() => {
      setWordIndex((i) => Math.min(i + 1, WORDS.length - 1));
    }, stepDuration);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col"
          style={{ background: "hsl(0 0% 4%)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Top-left label */}
          <motion.div
            className="absolute top-8 left-8"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-[0.3em]" style={{ color: "hsl(0 0% 53%)" }}>
              Viraj Walavalkar
            </span>
          </motion.div>

          {/* Center rotating word */}
          <div className="flex-1 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIndex}
                className="select-none text-4xl md:text-6xl lg:text-7xl"
                style={{
                  color: "rgba(245,245,245,0.8)",
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Bottom right counter */}
          <div className="absolute bottom-10 right-8">
            <span
              className="text-6xl md:text-8xl lg:text-9xl tabular-nums select-none"
              style={{ fontFamily: "'Instrument Serif', serif", color: "hsl(0 0% 96%)" }}
            >
              {String(count).padStart(3, "0")}
            </span>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px]" style={{ background: "rgba(255,255,255,0.06)" }}>
            <div
              className="h-full origin-left"
              style={{
                background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
                transform: `scaleX(${count / 100})`,
                transition: "transform 0.05s linear",
                boxShadow: "0 0 8px rgba(137,170,204,0.4)",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
