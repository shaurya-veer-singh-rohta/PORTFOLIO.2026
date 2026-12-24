"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { Reveal, ScrambleText } from "./MotionPrimitives";

export function EducationSection() {
  return (
    <section
      id="education"
      className="bg-[#0c0c0b] text-[#f4f4f0] py-24 sm:py-32 px-5 sm:px-8 border-b border-[#f4f4f0]/12"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#f4f4f0]/12 pb-6 mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9e9e98]">
              <ScrambleText text="04 / EDUCATION" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9e9e98]">
              Academic Timeline
            </span>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-14 max-w-2xl">
            Academic foundation in Computer Science & AI.
          </h2>
        </Reveal>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-[#f4f4f0]/20 space-y-12">
          {EDUCATION.map((item) => (
            <Reveal key={item.institution}>
              <div className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 bg-[#f4f4f0] border-2 border-[#0c0c0b]"
                />

                <div className="border border-[#f4f4f0]/15 bg-[#141413] p-6 sm:p-10">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f4f4f0]/10 pb-6 mb-6">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#9e9e98] mb-2">
                        <GraduationCap className="w-4 h-4" />
                        <span>{item.period}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold">
                        {item.institution}
                      </h3>
                      <p className="text-sm sm:text-base text-[#c8c8c0] mt-1">
                        {item.university}
                      </p>
                    </div>

                    <span className="px-3 py-1.5 border border-[#f4f4f0]/20 font-mono text-[11px] uppercase tracking-[0.15em] text-[#f4f4f0]">
                      {item.status}
                    </span>
                  </div>

                  <p className="text-lg sm:text-xl font-medium text-[#f4f4f0] mb-6">
                    {item.degree}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {item.focusAreas.map((area, idx) => (
                      <div
                        key={area}
                        className="flex items-start gap-3 p-3.5 border border-[#f4f4f0]/10 bg-[#0c0c0b]/60"
                      >
                        <span className="font-mono text-[11px] text-[#9e9e98] mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="text-sm text-[#c8c8c0]">{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
