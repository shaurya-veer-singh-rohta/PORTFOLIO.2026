"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Github } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0c0c0b]/75 backdrop-blur-sm"
          />

          {/* Inverted Warm Off-White Drawer Panel (inspired by andreysol.in) */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="relative z-10 w-full max-w-3xl h-full bg-[#f4f4f0] text-[#0c0c0b] overflow-y-auto border-l border-[#0c0c0b]/15 flex flex-col justify-between"
          >
            <div>
              {/* Sticky Drawer Header */}
              <div className="sticky top-0 z-20 bg-[#f4f4f0]/95 backdrop-blur-sm border-b border-[#0c0c0b]/12 px-6 sm:px-10 py-4 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#5a5a55]">
                  Case {project.index} · {project.category} · {project.year}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#0c0c0b]/20 font-mono text-xs uppercase tracking-[0.16em] hover:bg-[#0c0c0b] hover:text-[#f4f4f0] transition-colors"
                >
                  Close
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="px-6 sm:px-10 py-10 space-y-10">
                <div>
                  <h2
                    id="case-study-title"
                    className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-none mb-3"
                  >
                    {project.name}
                  </h2>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5a5a55]">
                    {project.tagline}
                  </p>
                </div>

                {/* 3-Column Metadata <dl> */}
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-[#0c0c0b]/12 py-6">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5a5a55] mb-1.5">
                      Category
                    </dt>
                    <dd className="text-sm font-medium">{project.category}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5a5a55] mb-1.5">
                      Year
                    </dt>
                    <dd className="text-sm font-medium">{project.year}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5a5a55] mb-1.5">
                      Primary Stack
                    </dt>
                    <dd className="text-sm font-medium">
                      {project.stack.slice(0, 6).join(" · ")}
                    </dd>
                  </div>
                </dl>

                {/* Narrative Sections */}
                <div className="space-y-8">
                  <section>
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a5a55] mb-3">
                      01 / Overview
                    </h3>
                    <p className="text-base text-[#1f1f1d] leading-relaxed">
                      {project.caseStudy.overview}
                    </p>
                  </section>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <section className="p-5 border border-[#0c0c0b]/12 bg-[#eaeae4]/60">
                      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a5a55] mb-3">
                        02 / Problem
                      </h3>
                      <p className="text-sm text-[#2c2c29] leading-relaxed">
                        {project.caseStudy.problem}
                      </p>
                    </section>
                    <section className="p-5 border border-[#0c0c0b]/12 bg-[#eaeae4]/60">
                      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a5a55] mb-3">
                        03 / Solution
                      </h3>
                      <p className="text-sm text-[#2c2c29] leading-relaxed">
                        {project.caseStudy.solution}
                      </p>
                    </section>
                  </div>

                  {/* Key Features */}
                  <section>
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a5a55] mb-4">
                      04 / Key Features
                    </h3>
                    <div className="space-y-3">
                      {project.caseStudy.features.map((feat) => (
                        <div
                          key={feat.code}
                          className="p-5 border border-[#0c0c0b]/12 bg-[#f4f4f0]"
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <h4 className="font-display text-lg font-bold">
                              {feat.title}
                            </h4>
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5a5a55]">
                              {feat.code}
                            </span>
                          </div>
                          <p className="text-sm text-[#2c2c29] leading-relaxed">
                            {feat.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Contribution & Deployment Note */}
                  <section className="space-y-4">
                    <div>
                      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a5a55] mb-2">
                        05 / My Contribution
                      </h3>
                      <p className="text-sm text-[#2c2c29] leading-relaxed">
                        {project.caseStudy.contribution}
                      </p>
                    </div>
                    <div className="p-4 border border-[#0c0c0b]/15 bg-[#eaeae4] text-xs text-[#444440] leading-relaxed">
                      <strong className="font-mono uppercase tracking-[0.12em] text-[#0c0c0b]">
                        Deployment Note:
                      </strong>{" "}
                      {project.caseStudy.deploymentNote}
                    </div>
                  </section>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="border-t border-[#0c0c0b]/12 px-6 sm:px-10 py-5 bg-[#eaeae4] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0c0c0b] text-[#f4f4f0] font-mono text-xs uppercase tracking-[0.16em] hover:bg-black transition-colors"
                  >
                    Open Live Site
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#0c0c0b]/25 text-[#0c0c0b] font-mono text-xs uppercase tracking-[0.16em] hover:bg-[#0c0c0b]/5 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#5a5a55] hover:text-[#0c0c0b]"
              >
                ESC to close
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
