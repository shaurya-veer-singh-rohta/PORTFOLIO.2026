"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { SvsrMonogram } from "./SvsrMonogram";
import { ScrambleText } from "./MotionPrimitives";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-architectural-dark text-[#f4f4f0] flex flex-col justify-between pt-28 pb-10 px-5 sm:px-8 border-b border-[#f4f4f0]/12"
    >
      {/* Top technical metadata strip */}
      <div className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-[#f4f4f0]/10 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-3"
        >
          <SvsrMonogram size="md" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e9e98]">
            Portfolio · 2026
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9e98]"
        >
          <ScrambleText text="NST · RISHIIHOOD UNIVERSITY" />
        </motion.div>
      </div>

      {/* Main oversized hero block */}
      <div className="max-w-7xl w-full mx-auto my-auto py-12 sm:py-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-[#9e9e98] mb-5"
        >
          {PORTFOLIO_CONFIG.role}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.03em] leading-[0.95] uppercase mb-8 max-w-5xl"
        >
          {PORTFOLIO_CONFIG.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="text-base sm:text-lg md:text-xl text-[#c8c8c0] max-w-2xl leading-relaxed mb-10"
        >
          {PORTFOLIO_CONFIG.intro}
        </motion.p>

        {/* Primary CTAs & Socials */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button
            type="button"
            onClick={scrollToProjects}
            className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#f4f4f0] text-[#0c0c0b] font-mono text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white transition-colors"
          >
            Explore My Work
            <ArrowDown className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#f4f4f0]/25 text-[#f4f4f0] font-mono text-xs uppercase tracking-[0.18em] hover:border-[#f4f4f0] hover:bg-[#f4f4f0]/5 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </button>

          <div className="flex items-center gap-2 sm:ml-2">
            <a
              href={PORTFOLIO_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#f4f4f0]/20 text-[#f4f4f0] hover:bg-[#f4f4f0] hover:text-[#0c0c0b] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#f4f4f0]/20 text-[#f4f4f0] hover:bg-[#f4f4f0] hover:text-[#0c0c0b] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between border-t border-[#f4f4f0]/10 pt-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e9e98]">
          B.Tech CS & AI · First Year
        </span>

        <button
          type="button"
          onClick={() => {
            const about = document.getElementById("about");
            if (about) about.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9e9e98] hover:text-[#f4f4f0] transition-colors group"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </button>

        <a
          href={PORTFOLIO_CONFIG.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9e98] hover:text-[#f4f4f0] transition-colors"
        >
          GitHub
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
