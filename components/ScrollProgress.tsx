"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  
  // Map 0-1 progress directly to 0-100% top position for perfect 1:1 sync without lag
  const topPosition = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const calculateScroll = useCallback((clientY: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    
    // Calculate how far down the track we clicked (0 to 1)
    const y = Math.max(0, Math.min(clientY - rect.top, rect.height));
    const percentage = y / rect.height;
    
    // Total scrollable height
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Programmatically scroll the window
    window.scrollTo({
      top: percentage * scrollableHeight,
      behavior: "auto"
    });
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    calculateScroll(e.clientY);
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging) {
        calculateScroll(e.clientY);
      }
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
      // Prevent text selection across the page while dragging the scrollbar
      document.body.style.userSelect = "none";
    }

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      document.body.style.userSelect = "";
    };
  }, [isDragging, calculateScroll]);

  return (
    <div 
      ref={trackRef}
      className="fixed top-0 right-2 bottom-0 w-8 z-[90] hidden md:flex justify-center cursor-grab active:cursor-grabbing group"
      onPointerDown={handlePointerDown}
      style={{ touchAction: "none" }} // Prevents browser panning on touch devices
    >
      {/* Background thin line - slightly brighter on hover */}
      <div className="absolute inset-y-0 w-[1px] bg-white/5 group-hover:bg-white/10 transition-colors" />
      
      {/* Glowing shooting star */}
      <motion.div
        className="absolute w-[4px] rounded-full -translate-y-1/2 transition-all duration-200"
        style={{
          top: topPosition,
          height: isDragging ? "48px" : "16px",
          background: "#ffffff",
          boxShadow: isDragging 
            ? "0 0 20px 4px rgba(137, 170, 204, 0.9), 0 0 40px 8px rgba(137, 170, 204, 0.6)"
            : "0 0 15px 3px rgba(137, 170, 204, 0.9), 0 0 30px 6px rgba(137, 170, 204, 0.5)",
          scale: isDragging ? 1.2 : 1,
        }}
      />
    </div>
  );
}
