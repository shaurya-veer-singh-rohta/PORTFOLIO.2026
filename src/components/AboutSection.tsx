"use client";

import React from "react";
import { User, ArrowUpRight } from "lucide-react";
import { ABOUT_INTERESTS, PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, ScrambleText } from "./MotionPrimitives";

export function AboutSection() {
  const hasPortrait = Boolean(PORTFOLIO_CONFIG.portraitImagePath);

  return (
    <section
      id="about"
      className="bg-[#f4f4f0] text-[#0c0c0b] py-24 sm:py-32 px-5 sm:px-8 border-b border-[#0c0c0b]/12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#0c0c0b]/12 pb-6 mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5a5a55]">
              <ScrambleText text="01 / ABOUT" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a5a55]">
              Editorial Profile
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                First-year CS & AI undergraduate focused on building practical,
                human-centered software.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-5 text-base sm:text-lg text-[#2c2c29] leading-relaxed">
                <p>
                  I am <strong>{PORTFOLIO_CONFIG.name}</strong>, a first-year
                  undergraduate pursuing a{" "}
                  <strong>{PORTFOLIO_CONFIG.degree}</strong> at{" "}
                  <strong>{PORTFOLIO_CONFIG.college}</strong>,{" "}
                  <strong>{PORTFOLIO_CONFIG.university}</strong>.
                </p>
                <p>
                  My focus is on building strong computer science fundamentals
                  while applying them to real-world problems through
                  full-stack web development, AI-assisted interfaces, and
                  hackathon prototyping. Rather than treating theory and
                  engineering separately, I learn by shipping projects that
                  solve tangible user needs.
                </p>
              </div>
            </Reveal>

            {/* Focus & Interests */}
            <Reveal delay={0.14}>
              <div className="pt-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a5a55] mb-5">
                  Areas of Focus & Interest
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ABOUT_INTERESTS.map((interest, idx) => (
                    <div
                      key={interest}
                      className="flex items-start gap-3 p-4 border border-[#0c0c0b]/12 bg-[#eaeae4]/50"
                    >
                      <span className="font-mono text-[11px] text-[#5a5a55] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium text-[#0c0c0b]">
                        {interest}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Portrait Slot */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="border border-[#0c0c0b]/15 bg-[#eaeae4] p-4 sm:p-5">
                <div className="relative aspect-[4/5] w-full bg-[#e0e0d8] border border-[#0c0c0b]/10 flex flex-col items-center justify-center overflow-hidden">
                  {hasPortrait ? (
                    <img
                      src={PORTFOLIO_CONFIG.portraitImagePath}
                      alt={PORTFOLIO_CONFIG.name}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  ) : (
                    <div className="text-center px-6 py-10 max-w-xs">
                      <div className="w-14 h-14 mx-auto mb-5 border border-[#0c0c0b]/20 flex items-center justify-center bg-[#f4f4f0]">
                        <User className="w-6 h-6 text-[#5a5a55]" />
                      </div>
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0c0c0b] mb-2">
                        Portrait Slot
                      </p>
                      <p className="text-xs text-[#5a5a55] leading-relaxed">
                        Reserved for your professional portrait. Add your image
                        at{" "}
                        <code className="font-mono bg-[#f4f4f0] px-1.5 py-0.5 border border-[#0c0c0b]/10">
                          public/images/portrait.jpg
                        </code>{" "}
                        and set{" "}
                        <code className="font-mono bg-[#f4f4f0] px-1.5 py-0.5 border border-[#0c0c0b]/10">
                          portraitImagePath
                        </code>
                        .
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#0c0c0b]/10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.15em] text-[#5a5a55]">
                  <span>SVSR · NST</span>
                  <a
                    href={PORTFOLIO_CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0c0c0b] hover:underline"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
