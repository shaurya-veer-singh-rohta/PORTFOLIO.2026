"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { type ProjectItem } from "@/data/portfolio";
import { ScrollProgress, CustomCursor } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { EducationSection } from "@/components/EducationSection";
import { ResumeSection } from "@/components/ResumeSection";
import { ContactSection } from "@/components/ContactSection";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";

export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main>
        <HeroSection onOpenResume={() => setResumeModalOpen(true)} />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection />
        <EducationSection />
        <ResumeSection
          modalOpen={resumeModalOpen}
          onOpenModal={() => setResumeModalOpen(true)}
          onCloseModal={() => setResumeModalOpen(false)}
        />
      </main>

      <ContactSection />

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </MotionConfig>
  );
}
