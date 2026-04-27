"use client";

import { motion, type Variants } from "framer-motion";
import { SparklesText } from "./sparkles-text";
import { ArrowDown } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="hero-glow relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      {/* Availability badge */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#111113] px-3 py-1.5 text-xs text-[#a1a1aa]"
      >
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#3b82f6]" />
        Available for full-time roles &amp; internships
      </motion.div>

      {/* Name */}
      <motion.h1
        custom={0.1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-4 text-5xl font-bold tracking-tight text-[#fafafa] sm:text-6xl lg:text-7xl"
      >
        <SparklesText text="Vishal Venu Bangrae" />
      </motion.h1>

      {/* Tagline */}
      <motion.p
        custom={0.22}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-10 max-w-xl text-lg leading-relaxed text-[#a1a1aa] sm:text-xl"
      >
        I build{" "}
        <span className="text-[#60a5fa]">fast, minimal interfaces</span> and
        the backend that keeps them honest.
      </motion.p>

      {/* CTAs */}
      <motion.div
        custom={0.34}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex flex-col items-center gap-3 sm:flex-row"
      >
        <a
          href="#projects"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#3b82f6] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563eb]"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#27272a] bg-transparent px-5 text-sm font-medium text-[#a1a1aa] transition-colors duration-150 hover:border-[#52525b] hover:text-[#fafafa]"
        >
          Get in touch
        </a>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 flex flex-col items-center gap-1"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-[#52525b]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
