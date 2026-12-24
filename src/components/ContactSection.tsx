"use client";

import React from "react";
import { ArrowUpRight, Github, Linkedin, Instagram, Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, ScrambleText } from "./MotionPrimitives";
import { SvsrMonogram } from "./SvsrMonogram";

export function ContactSection() {
  const hasEmail = Boolean(PORTFOLIO_CONFIG.email);

  return (
    <footer
      id="contact"
      className="bg-architectural-dark text-[#f4f4f0] pt-24 sm:pt-32 pb-12 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#f4f4f0]/12 pb-6 mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9e9e98]">
              <ScrambleText text="06 / CONTACT" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9e9e98]">
              Open to Opportunities
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-[#f4f4f0]/12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] mb-8">
                Let&apos;s Build Something Meaningful.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-base sm:text-lg text-[#c8c8c0] max-w-xl leading-relaxed mb-8">
                I am actively open to connecting around software and AI
                initiatives. Reach out if you would like to collaborate on:
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
                {[
                  "Internship opportunities",
                  "Hackathon collaborations",
                  "AI & software development projects",
                  "Professional networking",
                ].map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 p-3.5 border border-[#f4f4f0]/12 bg-[#141413]/80 text-sm text-[#e4e4de]"
                  >
                    <span className="font-mono text-[11px] text-[#9e9e98]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <Reveal delay={0.12}>
              <div className="border border-[#f4f4f0]/15 bg-[#141413] p-6 sm:p-8 space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9e98] mb-2">
                    Direct Email
                  </p>
                  {hasEmail ? (
                    <a
                      href={`mailto:${PORTFOLIO_CONFIG.email}`}
                      className="inline-flex items-center gap-2 text-lg font-medium text-[#f4f4f0] hover:underline"
                    >
                      <Mail className="w-4 h-4" />
                      {PORTFOLIO_CONFIG.email}
                    </a>
                  ) : (
                    <div className="p-3.5 border border-dashed border-[#f4f4f0]/20 bg-[#0c0c0b]">
                      <p className="text-xs text-[#9e9e98] leading-relaxed">
                        Email address not yet configured. Add your preferred
                        contact email in{" "}
                        <code className="font-mono text-[#f4f4f0]">
                          src/data/portfolio.ts
                        </code>
                        .
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9e98] mb-3">
                    Social Channels
                  </p>
                  <div className="space-y-2.5">
                    <a
                      href={PORTFOLIO_CONFIG.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full px-4 py-3 border border-[#f4f4f0]/15 bg-[#0c0c0b] flex items-center justify-between hover:border-[#f4f4f0] transition-colors group"
                    >
                      <span className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#9e9e98] group-hover:text-[#f4f4f0]" />
                    </a>

                    <a
                      href={PORTFOLIO_CONFIG.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full px-4 py-3 border border-[#f4f4f0]/15 bg-[#0c0c0b] flex items-center justify-between hover:border-[#f4f4f0] transition-colors group"
                    >
                      <span className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                        <Github className="w-4 h-4" />
                        GitHub
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#9e9e98] group-hover:text-[#f4f4f0]" />
                    </a>

                    <a
                      href={PORTFOLIO_CONFIG.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full px-4 py-3 border border-[#f4f4f0]/15 bg-[#0c0c0b] flex items-center justify-between hover:border-[#f4f4f0] transition-colors group"
                    >
                      <span className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                        <Instagram className="w-4 h-4" />
                        Instagram
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#9e9e98] group-hover:text-[#f4f4f0]" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9e9e98]">
          <div className="flex items-center gap-3">
            <SvsrMonogram size="sm" />
            <span>{PORTFOLIO_CONFIG.name}</span>
          </div>
          <span>
            © {new Date().getFullYear()} · {PORTFOLIO_CONFIG.college}
          </span>
        </div>
      </div>
    </footer>
  );
}
