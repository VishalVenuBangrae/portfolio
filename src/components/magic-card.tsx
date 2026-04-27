"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagicCardProps {
  children: React.ReactNode;
  className?: string;
}

export function MagicCard({ children, className = "" }: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [gradientPos, setGradientPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGradientPos({ x, y });
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={`relative overflow-hidden rounded-xl border border-[#27272a] bg-[#111113] transition-colors duration-300 hover:border-[#3b3b45] ${className}`}
    >
      {/* Spotlight gradient that follows the cursor */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${gradientPos.x}% ${gradientPos.y}%, rgba(59,130,246,0.07) 0%, transparent 70%)`,
        }}
      />
      {/* Top-edge accent line on hover */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(96,165,250,0.5) 50%, transparent 100%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
