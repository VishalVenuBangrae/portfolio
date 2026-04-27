"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Sparkle {
  id: string;
  x: string;
  y: string;
  size: number;
  opacity: number;
  delay: number;
}

function generateSparkle(): Sparkle {
  return {
    id: Math.random().toString(36).slice(2),
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    size: Math.random() * 8 + 6,
    opacity: Math.random() * 0.6 + 0.4,
    delay: Math.random() * 0.6,
  };
}

interface SparklesTextProps {
  text: string;
  className?: string;
  sparkleCount?: number;
}

export function SparklesText({
  text,
  className = "",
  sparkleCount = 7,
}: SparklesTextProps) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setSparkles(
      Array.from({ length: sparkleCount }, generateSparkle)
    );

    intervalRef.current = setInterval(() => {
      setSparkles((prev) => {
        const next = [...prev];
        const idx = Math.floor(Math.random() * next.length);
        next[idx] = generateSparkle();
        return next;
      });
    }, 600);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [sparkleCount]);

  return (
    <span className={`relative inline-block ${className}`}>
      {sparkles.map((s) => (
        <AnimatePresence key={s.id}>
          <motion.svg
            key={s.id}
            style={{
              position: "absolute",
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              pointerEvents: "none",
              zIndex: 10,
            }}
            initial={{ opacity: 0, scale: 0, rotate: 0 }}
            animate={{
              opacity: [0, s.opacity, 0],
              scale: [0, 1, 0],
              rotate: [0, 90, 180],
            }}
            transition={{ duration: 1.2, delay: s.delay, ease: "easeInOut" }}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M12 2L13.5 10.5L22 12L13.5 13.5L12 22L10.5 13.5L2 12L10.5 10.5L12 2Z"
              fill="#60a5fa"
            />
          </motion.svg>
        </AnimatePresence>
      ))}
      <span className="relative z-20">{text}</span>
    </span>
  );
}
