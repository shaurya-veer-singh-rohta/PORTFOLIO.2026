"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  Download,
  FileText,
  X,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, ScrambleText } from "./MotionPrimitives";

interface ResumeSectionProps {
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export function ResumeSection({
  modalOpen,
  onOpenModal,
  onCloseModal,
}: ResumeSectionProps) {
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch(PORTFOLIO_CONFIG.resumePdfPath, { method: "HEAD" })
      .then((res) => {
        if (active) setPdfAvailable(res.ok);
      })
      .catch(() => {
        if (active) setPdfAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseModal();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modalOpen, onCloseModal]);

  const handleDownload = () => {
    if (pdfAvailable) {
      const link = document.createElement("a");
      link.href = PORTFOLIO_CONFIG.resumePdfPath;
      link.download = "Shaurya_Veer_Singh_Rohta_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      onOpenModal();
    }
  };

  return (
    <section
      id="resume"
      className="bg-[#f4f4f0] text-[#0c0c0b] py-24 sm:py-32 px-5 sm:px-8 border-b border-[#0c0c0b]/12"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#0c0c0b]/12 pb-6 mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5a5a55]">
              <ScrambleText text="05 / RESUME & CV" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5a5a55]">
              Curriculum Vitae
            </span>
          </div>
        </Reveal>

        <Reveal>
          <div className="border border-[#0c0c0b]/15 bg-[#eaeae4]/50 p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#5a5a55] mb-4">
                <FileText className="w-4 h-4" />
                <span>
                  {pdfAvailable
                    ? "PDF Document Ready"
                    : "Awaiting PDF Upload"}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Curriculum Vitae & Academic Record
              </h2>
              <p className="text-sm sm:text-base text-[#2c2c29] leading-relaxed">
                {pdfAvailable
                  ? "Preview my resume directly in the browser or download a local PDF copy."
                  : "LinkedIn requires authentication to view full profile documents, and no fabricated resume is generated here. Upload your CV PDF to the configured local path to activate instant preview and download."}
              </p>
              <p className="mt-3 font-mono text-xs text-[#5a5a55]">
                Configured path:{" "}
                <code className="bg-[#f4f4f0] px-1.5 py-0.5 border border-[#0c0c0b]/12 text-[#0c0c0b]">
                  public{PORTFOLIO_CONFIG.resumePdfPath}
                </code>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#0c0c0b] text-[#f4f4f0] font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:bg-black transition-colors"
              >
                <Eye className="w-4 h-4" />
                View Resume
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#0c0c0b]/25 text-[#0c0c0b] font-mono text-xs uppercase tracking-[0.16em] hover:bg-[#0c0c0b]/5 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseModal}
              className="fixed inset-0 bg-[#0c0c0b]/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-4xl bg-[#f4f4f0] text-[#0c0c0b] border border-[#0c0c0b]/20 flex flex-col max-h-[90vh]"
            >
              <div className="px-6 py-4 border-b border-[#0c0c0b]/12 flex items-center justify-between">
                <h3
                  id="resume-modal-title"
                  className="font-mono text-xs uppercase tracking-[0.18em] font-semibold"
                >
                  Resume Preview · {PORTFOLIO_CONFIG.name}
                </h3>
                <button
                  type="button"
                  onClick={onCloseModal}
                  aria-label="Close resume modal"
                  className="p-1.5 border border-[#0c0c0b]/20 hover:bg-[#0c0c0b] hover:text-[#f4f4f0] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-auto p-6">
                {pdfAvailable ? (
                  <iframe
                    src={PORTFOLIO_CONFIG.resumePdfPath}
                    title="Shaurya Veer Singh Rohta Resume"
                    className="w-full h-[68vh] border border-[#0c0c0b]/15 bg-white"
                  />
                ) : (
                  <div className="border border-dashed border-[#0c0c0b]/25 bg-[#eaeae4] p-8 sm:p-12 text-center max-w-xl mx-auto my-8">
                    <AlertCircle className="w-8 h-8 mx-auto mb-4 text-[#0c0c0b]" />
                    <h4 className="font-display text-2xl font-bold mb-3">
                      Upload Your Resume PDF
                    </h4>
                    <p className="text-sm text-[#2c2c29] leading-relaxed mb-6">
                      Your LinkedIn profile is gated behind authentication, so
                      your CV could not be fetched automatically. To enable
                      live PDF preview and downloads, place your resume file at{" "}
                      <code className="font-mono bg-[#f4f4f0] px-1.5 py-0.5 border border-[#0c0c0b]/12">
                        public/resume.pdf
                      </code>
                      .
                    </p>
                    <a
                      href={PORTFOLIO_CONFIG.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0c0c0b] text-[#f4f4f0] font-mono text-xs uppercase tracking-[0.16em]"
                    >
                      Open LinkedIn Profile
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
