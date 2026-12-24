"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Layers,
  ChevronDown,
  ChevronUp,
  Maximize2,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal, ScrambleText } from "./MotionPrimitives";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const STUDIO_MODES = [
  {
    id: "captions",
    label: "01 · Smart Captions",
    badge: "EN-IN · TIMESTAMPED",
    caption:
      "“Inside the chloroplast, light energy excites electrons along the thylakoid membrane to drive ATP synthesis.”",
    meta: "00:42 / 06:18 · Clickable transcript + TXT export",
  },
  {
    id: "isl",
    label: "02 · Indian Sign Language",
    badge: "35 CLASSES · MEDIAPIPE",
    caption:
      "Synchronized letter-by-letter ISL presentation + live webcam hand-gesture recognition (1–9, A–Z) & Text-to-Sign converter.",
    meta: "Hand Landmarker + Client-Side MLP Classifier",
  },
  {
    id: "narration",
    label: "03 · Blind & Low-Vision",
    badge: "WEB SPEECH · ARIA LIVE",
    caption:
      "Spoken lecture narration with adjustable playback rate (1.0x), high-contrast strip mode, scalable typography, and keyboard shortcuts.",
    meta: "Space / K · J / L · M · F · Tab",
  },
  {
    id: "aac",
    label: "04 · AAC Board",
    badge: "EXPRESSIVE VOICE",
    caption:
      "One-tap classroom communication phrases and custom text-to-speech messages spoken aloud via browser SpeechSynthesis.",
    meta: "Quick Classroom Phrases + Custom Speech Input",
  },
] as const;

function ProjectCard({
  project,
  onSelectProject,
}: {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [activeMode, setActiveMode] = useState<string>("captions");

  const currentMode =
    STUDIO_MODES.find((m) => m.id === activeMode) ?? STUDIO_MODES[0];

  return (
    <article className="border border-[#f4f4f0]/15 bg-[#141413]">
      {/* Card Header */}
      <div className="p-6 sm:p-10 border-b border-[#f4f4f0]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9e9e98]">
              Project {project.index}
            </span>
            <span className="text-[#9e9e98]/40">/</span>
            <span className="px-2.5 py-1 border border-[#f4f4f0]/20 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f4f4f0]">
              {project.category}
            </span>
            <span className="font-mono text-xs text-[#9e9e98]">
              {project.year}
            </span>
          </div>

          <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-3">
            {project.name}
          </h3>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9e9e98]">
            {project.tagline}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#f4f4f0] text-[#0c0c0b] font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white transition-colors"
            >
              Live Demo
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#f4f4f0]/25 text-[#f4f4f0] font-mono text-xs uppercase tracking-[0.16em] hover:border-[#f4f4f0] hover:bg-[#f4f4f0]/5 transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          )}

          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="inline-flex items-center gap-2 px-5 py-3 border border-[#f4f4f0]/25 text-[#f4f4f0] font-mono text-xs uppercase tracking-[0.16em] hover:bg-[#f4f4f0] hover:text-[#0c0c0b] transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Case Study
          </button>
        </div>
      </div>

      {/* Interactive Preview Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#f4f4f0]/12">
        {/* Left: Live Studio Workspace Preview */}
        <div className="lg:col-span-7 p-6 sm:p-10 bg-dot-dark border-b lg:border-b-0 lg:border-r border-[#f4f4f0]/12">
          <div className="border border-[#f4f4f0]/20 bg-[#0c0c0b] p-5 sm:p-6">
            {/* Mock Browser / Studio Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f4f4f0]/12 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f4f4f0]/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#f4f4f0]/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#f4f4f0]/25" />
                <span className="ml-2 font-mono text-[11px] text-[#9e9e98]">
                  signbridge.studio
                </span>
              </div>
              <span className="px-2 py-0.5 border border-[#f4f4f0]/20 font-mono text-[10px] uppercase tracking-[0.15em] text-[#f4f4f0]">
                Interactive Preview
              </span>
            </div>

            {/* 4-Mode Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
              {STUDIO_MODES.map((mode) => {
                const isSelected = mode.id === activeMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveMode(mode.id)}
                    className={`px-3 py-2 text-left font-mono text-[10px] uppercase tracking-[0.12em] border transition-colors ${
                      isSelected
                        ? "bg-[#f4f4f0] text-[#0c0c0b] border-[#f4f4f0] font-semibold"
                        : "bg-[#141413] text-[#9e9e98] border-[#f4f4f0]/12 hover:text-[#f4f4f0]"
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            {/* Active Mode Output */}
            <div className="border border-[#f4f4f0]/12 bg-[#141413] p-5 min-h-[168px] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9e9e98]">
                  Active Lecture Stream · Photosynthesis
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#f4f4f0]">
                  {currentMode.badge}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#f4f4f0] leading-relaxed my-2">
                {currentMode.caption}
              </p>

              <div className="pt-3 mt-3 border-t border-[#f4f4f0]/10 flex items-center justify-between font-mono text-[11px] text-[#9e9e98]">
                <span>{currentMode.meta}</span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#f4f4f0] hover:underline"
                >
                  Open App
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Summary & Verified Stack */}
        <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
          <div>
            <p className="text-base text-[#c8c8c0] leading-relaxed mb-6">
              {project.summary}
            </p>

            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9e98] mb-3">
              Key Capabilities
            </h4>
            <ul className="space-y-2.5 mb-6">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#e4e4de]"
                >
                  <span className="font-mono text-[#9e9e98] mt-0.5">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9e98] mb-3">
              Verified Technology Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 border border-[#f4f4f0]/15 bg-[#0c0c0b] font-mono text-[10px] uppercase tracking-[0.1em] text-[#c8c8c0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Inline Case Study Toggle */}
      <div>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="w-full px-6 sm:px-10 py-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[#c8c8c0] hover:bg-[#f4f4f0]/5 transition-colors"
        >
          <span className="inline-flex items-center gap-2.5">
            <Layers className="w-4 h-4" />
            {expanded ? "Hide Quick Case Summary" : "Expand Quick Case Summary"}
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="overflow-hidden border-t border-[#f4f4f0]/12"
            >
              <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#0c0c0b]/60">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#9e9e98] mb-2">
                    Problem Statement
                  </h4>
                  <p className="text-sm text-[#c8c8c0] leading-relaxed">
                    {project.caseStudy.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-[#9e9e98] mb-2">
                    Solution & Contribution
                  </h4>
                  <p className="text-sm text-[#c8c8c0] leading-relaxed mb-4">
                    {project.caseStudy.solution}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="font-mono text-xs uppercase tracking-[0.16em] text-[#f4f4f0] underline underline-offset-4 hover:text-white"
                  >
                    Read Full Case Study Drawer →
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="bg-[#0c0c0b] text-[#f4f4f0] py-24 sm:py-32 px-5 sm:px-8 border-b border-[#f4f4f0]/12"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#f4f4f0]/12 pb-6 mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9e9e98]">
              <ScrambleText text="02 / SELECTED WORK" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9e9e98]">
              Case Studies
            </span>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-2xl leading-[1.08]">
              Built with purpose, tested in the real world.
            </h2>
            <p className="text-sm text-[#9e9e98] max-w-sm leading-relaxed">
              Interactive case-study showcase engineered with reusable project
              modules for future builds.
            </p>
          </div>
        </Reveal>

        {/* Project List */}
        <div className="space-y-10">
          {PROJECTS.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard
                project={project}
                onSelectProject={onSelectProject}
              />
            </Reveal>
          ))}
        </div>

        {/* Reusable Future Projects Note */}
        <Reveal delay={0.1}>
          <div className="mt-10 border border-dashed border-[#f4f4f0]/20 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9e9e98] mb-1">
                Project 02 / Upcoming
              </p>
              <p className="text-sm text-[#c8c8c0]">
                More software engineering and AI projects in progress. This
                showcase is modular—new entries can be added directly in{" "}
                <code className="font-mono text-xs bg-[#141413] px-1.5 py-0.5 border border-[#f4f4f0]/15">
                  src/data/portfolio.ts
                </code>
                .
              </p>
            </div>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9e9e98]">
              In Development
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
