"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Cpu,
  Wrench,
  Award,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillStatus } from "@/data/portfolio";
import { Reveal, ScrambleText } from "./MotionPrimitives";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  programming: <Code2 className="w-4 h-4" />,
  web: <Globe className="w-4 h-4" />,
  ai: <Cpu className="w-4 h-4" />,
  tools: <Wrench className="w-4 h-4" />,
  personal: <Award className="w-4 h-4" />,
};

export function SkillsSection() {
  const [filter, setFilter] = useState<"all" | SkillStatus>("all");

  return (
    <section
      id="skills"
      className="bg-[#f4f4f0] text-[#0c0c0b] py-24 sm:py-32 px-5 sm:px-8 border-b border-[#0c0c0b]/12"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#0c0c0b]/12 pb-6 mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5a5a55]">
              <ScrambleText text="03 / SKILLS & CAPABILITIES" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a5a55]">
              Verified vs. Exploring
            </span>
          </div>
        </Reveal>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-2xl leading-[1.08]">
              Technical foundation & active learning stack.
            </h2>
          </Reveal>

          {/* Filter pills */}
          <Reveal delay={0.08}>
            <div
              role="group"
              aria-label="Filter skills by verification status"
              className="inline-flex flex-wrap border border-[#0c0c0b]/15 bg-[#eaeae4] p-1"
            >
              {[
                { id: "all", label: "All" },
                { id: "verified", label: "Verified · GitHub" },
                { id: "learning", label: "Learning & Exploring" },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id as "all" | SkillStatus)}
                    className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? "bg-[#0c0c0b] text-[#f4f4f0]"
                        : "text-[#5a5a55] hover:text-[#0c0c0b]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const visibleSkills = category.skills.filter(
              (skill) => filter === "all" || skill.status === filter
            );

            if (visibleSkills.length === 0) return null;

            return (
              <Reveal key={category.id} delay={idx * 0.06}>
                <div className="h-full border border-[#0c0c0b]/15 bg-[#f4f4f0] p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#0c0c0b]/10 pb-4 mb-6">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 border border-[#0c0c0b]/20 flex items-center justify-center bg-[#eaeae4]">
                          {CATEGORY_ICONS[category.id]}
                        </span>
                        <div>
                          <h3 className="font-display text-xl font-bold">
                            {category.title}
                          </h3>
                          <p className="text-xs text-[#5a5a55]">
                            {category.description}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#5a5a55]">
                        {category.index}
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {visibleSkills.map((skill) => (
                        <motion.li
                          key={skill.name}
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.18 }}
                          className="p-3.5 border border-[#0c0c0b]/10 bg-[#eaeae4]/45 flex items-start justify-between gap-4"
                        >
                          <div>
                            <p className="font-medium text-sm text-[#0c0c0b]">
                              {skill.name}
                            </p>
                            <p className="text-xs text-[#5a5a55] mt-0.5">
                              {skill.detail}
                            </p>
                          </div>

                          <span
                            className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] border ${
                              skill.status === "verified"
                                ? "bg-[#0c0c0b] text-[#f4f4f0] border-[#0c0c0b]"
                                : "bg-transparent text-[#5a5a55] border-[#0c0c0b]/20"
                            }`}
                          >
                            {skill.status === "verified" ? (
                              <>
                                <CheckCircle2 className="w-3 h-3" />
                                Verified
                              </>
                            ) : (
                              <>
                                <Compass className="w-3 h-3" />
                                Exploring
                              </>
                            )}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
