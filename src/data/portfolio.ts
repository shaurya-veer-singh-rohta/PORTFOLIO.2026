export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  solution: string;
  features: {
    code: string;
    title: string;
    description: string;
  }[];
  contribution: string;
  deploymentNote: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  year: string;
  tagline: string;
  summary: string;
  liveUrl?: string;
  githubUrl?: string;
  stack: string[];
  highlights: string[];
  caseStudy: ProjectCaseStudy;
}

export type SkillStatus = "verified" | "learning";

export interface SkillItem {
  name: string;
  status: SkillStatus;
  detail: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface EducationItem {
  index: string;
  institution: string;
  university: string;
  degree: string;
  status: string;
  period: string;
  focusAreas: string[];
}

export interface ExperienceItem {
  index: string;
  company: string;
  role: string;
  period: string;
  status: string;
  summary: string;
}

export const PORTFOLIO_CONFIG = {
  name: "Shaurya Veer Singh Rohta",
  brand: "SVSR",
  role: "Computer Science & Artificial Intelligence Undergraduate",
  intro:
    "Building intelligent digital experiences, solving problems through code, and exploring the intersection of artificial intelligence and software engineering.",
  college: "Newton School of Technology (NST)",
  university: "Rishihood University",
  degree: "B.Tech in Computer Science and Artificial Intelligence",
  yearStatus: "First-year undergraduate student",
  // Configurable fields — update these when ready
  email: "", // e.g., "hello@yourdomain.com"
  resumePdfPath: "/resume.pdf", // Place your CV PDF at public/resume.pdf
  portraitImagePath: "/images/portrait.jpg",
  socials: {
    github: "https://github.com/shaurya-veer-singh-rohta",
    linkedin: "https://www.linkedin.com/in/shaurya-veer-singh-rohta/",
    instagram: "https://www.instagram.com/shaurya_veer_singh_rohta/",
  },
} as const;

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

export const ABOUT_INTERESTS = [
  "Artificial Intelligence & Machine Learning",
  "Software Engineering",
  "Full-Stack Web Development",
  "Data Structures & Algorithms",
  "Hackathons & Rapid Prototyping",
  "Building Practical Solutions to Real-World Problems",
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: "01",
    company: "KATBOTZ",
    role: "Intern",
    period: "23 June 2025 — 26 September 2025",
    status: "Internship",
    summary:
      "Completed a 3-month internship at KATBOTZ, gaining hands-on industry exposure, collaborating in a professional engineering environment, and applying problem-solving skills to real-world workflows.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "signbridge",
    index: "01",
    name: "SignBridge",
    category: "Hackathon Project",
    year: "2026",
    tagline: "One Classroom. Every Voice. Every Learner.",
    summary:
      "My first hackathon project — a multi-modal classroom accessibility platform designed to bridge communication gaps through synchronized Indian Sign Language (ISL) presentation, live captions, audio narration, and AAC tools.",
    liveUrl: "https://signbridge-mu-six.vercel.app/",
    githubUrl: "https://github.com/shaurya-veer-singh-rohta/SignBridge",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Three.js",
      "MediaPipe",
      "Web Speech API",
      "Express",
      "Node.js",
      "SQLite",
      "Python",
      "FastAPI",
      "faster-whisper",
      "FFmpeg",
      "Google Gemini",
      "Vercel",
    ],
    highlights: [
      "Four composable accessibility modes in one workspace",
      "Client-side MediaPipe ISL hand gesture recognition (35 classes: 1–9, A–Z)",
      "Text-to-Hand-Sign converter with speech dictation & ISL visuals",
      "WCAG-minded narration, high-contrast & keyboard shortcuts",
    ],
    caseStudy: {
      overview:
        "SignBridge is a multi-modal classroom accessibility web application built around a unified lecture workspace. Instead of isolating deaf, hard-of-hearing, blind, low-vision, or non-speaking students into separate tools, it lets learners combine four synchronized accessibility modes simultaneously.",
      problem:
        "Digital classrooms and recorded lectures are typically built for a single sensory channel. Students who rely on Indian Sign Language (ISL), screen readers, high-contrast captions, or Augmentative and Alternative Communication (AAC) boards face fragmented tools that rarely stay synchronized with live lecture content.",
      solution:
        "SignBridge unifies lecture playback, timestamped transcripts, letter-by-letter and word-synchronized ISL presentation, browser-based Web Speech narration, and a one-tap AAC communication board inside one keyboard-accessible interface—supplemented by a live webcam ISL gesture recognizer and a Text-to-Sign converter.",
      features: [
        {
          code: "01 / ISL",
          title: "Indian Sign Language & Live Gesture Recognition",
          description:
            "Includes a live webcam ISL recognizer powered by MediaPipe Hand Landmarker and a client-side MLP model across 35 classes (1–9, A–Z), a Text-to-Hand-Sign converter with voice dictation, and synchronized word/letter ISL presentation.",
        },
        {
          code: "02 / CAPTIONS",
          title: "Synchronized Smart Captions",
          description:
            "Timestamped, clickable lecture transcripts with adjustable caption sizing (sm to xl), high-contrast strip mode, and TXT export—backed in the full architecture by FFmpeg audio extraction and faster-whisper transcription.",
        },
        {
          code: "03 / NARRATION",
          title: "Blind & Low-Vision Support",
          description:
            "Browser SpeechSynthesis narration with adjustable playback rate, ARIA live regions, scalable typography (16px–20px), Reduced Motion support, High-Contrast mode, and full keyboard shortcuts.",
        },
        {
          code: "04 / AAC",
          title: "Expressive AAC Communication Board",
          description:
            "One-tap preset classroom phrases and custom text-to-speech input spoken aloud via Web Speech API so learners can participate directly in classroom discussions.",
        },
      ],
      contribution:
        "Built as my first hackathon project and published on GitHub and Vercel. Contributed to designing and implementing the multi-modal frontend architecture, accessibility controls, and interactive workspace experience.",
      deploymentNote:
        "The live Vercel deployment serves the static frontend SPA, client-side MediaPipe ML models, static ISL hand-sign references, and an interactive sample lecture workspace. Full server-side MP4 upload, faster-whisper transcription, SQLite persistence, and Gemini study aids run in the local full-stack backend.",
    },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming",
    description: "Core languages and problem-solving foundations.",
    skills: [
      {
        name: "Python",
        status: "learning",
        detail: "Currently learning — Python fundamentals & GitHub projects (To_Do_List, SignBridge)",
      },
      {
        name: "Data Structures & Algorithms",
        status: "learning",
        detail: "Currently learning — problem solving & foundations",
      },
    ],
  },
  {
    id: "web",
    index: "02",
    title: "Web Development",
    description: "Frontend interfaces and modern web applications.",
    skills: [
      {
        name: "HTML & CSS",
        status: "verified",
        detail: "Verified through deployed web projects",
      },
      {
        name: "JavaScript & TypeScript",
        status: "verified",
        detail: "GitHub repositories & SignBridge SPA",
      },
      {
        name: "React",
        status: "verified",
        detail: "Verified in SignBridge frontend (React 19)",
      },
      {
        name: "Next.js",
        status: "learning",
        detail: "Exploring — App Router, SSR & modern UI systems",
      },
    ],
  },
  {
    id: "ai",
    index: "03",
    title: "Artificial Intelligence",
    description: "Applied AI workflows and foundational exploration.",
    skills: [
      {
        name: "AI-Powered Applications",
        status: "verified",
        detail: "SignBridge (MediaPipe, faster-whisper, Gemini API)",
      },
      {
        name: "Artificial Intelligence",
        status: "learning",
        detail: "Currently exploring — B.Tech CS & AI specialization",
      },
      {
        name: "Machine Learning",
        status: "learning",
        detail: "Currently learning — core concepts & model integration",
      },
    ],
  },
  {
    id: "tools",
    index: "04",
    title: "Tools",
    description: "Version control, editors, and deployment workflows.",
    skills: [
      {
        name: "Git",
        status: "verified",
        detail: "Version control across public repositories",
      },
      {
        name: "GitHub",
        status: "verified",
        detail: "Active repository hosting & collaboration",
      },
      {
        name: "Vercel",
        status: "verified",
        detail: "Live production deployment (SignBridge)",
      },
      {
        name: "VS Code",
        status: "learning",
        detail: "Primary development environment",
      },
    ],
  },
  {
    id: "personal",
    index: "05",
    title: "Communication & Athletics",
    description: "Leadership, teamwork, and extracurricular strengths.",
    skills: [
      {
        name: "Public Speaking",
        status: "verified",
        detail: "Presentations, communication & stage confidence",
      },
      {
        name: "Basketball",
        status: "verified",
        detail: "Teamwork, discipline & competitive athletics",
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    index: "01",
    institution: "Newton School of Technology (NST)",
    university: "Rishihood University",
    degree: "B.Tech in Computer Science and Artificial Intelligence",
    status: "First-year undergraduate · Currently pursuing",
    period: "2026 — Present",
    focusAreas: [
      "Computer Science Fundamentals & Python",
      "Artificial Intelligence & Mathematical Foundations",
      "Software Engineering & Full-Stack Web Development",
      "Hackathons, Peer Collaboration & Practical Problem Solving",
    ],
  },
  {
    index: "02",
    institution: "Roots Country School",
    university: "Schooling & High School",
    degree: "Primary through Senior Secondary Education",
    status: "2012 — 2026",
    period: "2012 — 2026",
    focusAreas: [
      "Academic Foundation & Science Stream",
      "Public Speaking & Stage Communication",
      "Basketball & Team Athletics",
      "Early Interest in Technology & Problem Solving",
    ],
  },
];
