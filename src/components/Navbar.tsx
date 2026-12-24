"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PORTFOLIO_CONFIG } from "@/data/portfolio";
import { SvsrMonogram } from "./SvsrMonogram";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-[#0c0c0b]/90 backdrop-blur-md border-b border-[#f4f4f0]/12"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between"
      >
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="inline-flex items-center gap-3 text-left focus:outline-none group"
        >
          <SvsrMonogram size="sm" />
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.18em] text-[#9e9e98] group-hover:text-[#f4f4f0] transition-colors">
            {PORTFOLIO_CONFIG.name}
          </span>
        </button>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "text-[#f4f4f0]"
                      : "text-[#9e9e98] hover:text-[#f4f4f0]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute left-3.5 right-3.5 bottom-0.5 h-[1.5px] bg-[#f4f4f0]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#f4f4f0]/20 text-[#f4f4f0] hover:bg-[#f4f4f0] hover:text-[#0c0c0b] transition-colors"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="lg:hidden overflow-hidden bg-[#0c0c0b] border-b border-[#f4f4f0]/15"
          >
            <ul className="px-5 py-4 flex flex-col divide-y divide-[#f4f4f0]/10">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className="w-full py-3.5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-left"
                    >
                      <span
                        className={
                          isActive ? "text-[#f4f4f0] font-semibold" : "text-[#9e9e98]"
                        }
                      >
                        {item.label}
                      </span>
                      <span className="text-[10px] text-[#9e9e98]">
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
