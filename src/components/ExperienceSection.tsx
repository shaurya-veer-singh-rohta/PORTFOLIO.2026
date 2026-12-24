"use client";

import React from "react";
import { Briefcase } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal, ScrambleText } from "./MotionPrimitives";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#0c0c0b] text-[#f4f4f0] py-24 sm:py-32 px-5 sm:px-8 border-b border-[#f4f4f0]/12"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#f4f4f0]/12 pb-6 mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9e9e98]">
              <ScrambleText text="02 / EXPERIENCE" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9e9e98]">
              Industry Exposure
            </span>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-14 max-w-2xl">
            Early industry experience & practical collaboration.
          </h2>
        </Reveal>

        <div className="space-y-8">
          {EXPERIENCES.map((item) => (
            <Reveal key={item.company}>
              <article className="border border-[#f4f4f0]/15 bg-[#141413] p-6 sm:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f4f4f0]/10 pb-6 mb-6">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#9e9e98] mb-2">
                      <Briefcase className="w-4 h-4" />
                      <span>{item.period}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold">
                      {item.company}
                    </h3>
                    <p className="text-sm sm:text-base text-[#c8c8c0] mt-1">
                      {item.role}
                    </p>
                  </div>

                  <span className="px-3 py-1.5 border border-[#f4f4f0]/20 font-mono text-[11px] uppercase tracking-[0.15em] text-[#f4f4f0]">
                    {item.status}
                  </span>
                </div>

                <p className="text-base text-[#c8c8c0] leading-relaxed max-w-3xl">
                  {item.summary}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
