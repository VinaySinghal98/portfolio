export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: "4+", label: "Years Experience" },
  { value: "70%", label: "Page Load Reduction" },
  { value: "40%", label: "Faster Issue Resolution" },
  { value: "30%", label: "Faster Feature Delivery" },
];

export const SKILL_GROUPS = [
  {
    label: "Frontend Core",
    skills: [
      "React.js", "Next.js", "TypeScript", "JavaScript (ES6+)",
      "Redux", "Tailwind CSS", "HTML5", "CSS3",
      "Accessibility (WCAG 2.1)", "Webpack", "Vite",
    ],
  },
  {
    label: "Real-Time & APIs",
    skills: ["WebSocket", "Server-Sent Events", "REST APIs", "Event Streaming"],
  },
  {
    label: "AI & Cloud",
    skills: ["AWS S3", "AWS Polly", "AWS Transcribe", "Deepgram SDK", "ElevenLabs", "OpenAI APIs"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "C#", ".NET", "SQL Server"],
  },
  {
    label: "Tooling",
    skills: ["Git", "GitHub Actions", "Docker", "Figma", "Jest", "React Testing Library"],
  },
];

export const SKILLS = [
  "React.js", "Next.js", "TypeScript", "Redux", "WebSocket",
  "Tailwind CSS", "AWS Polly", "Deepgram SDK", "ElevenLabs",
  "Node.js", "Docker", "GitHub Actions", "Jest", "Figma",
];

export const EXPERIENCE = [
  {
    id: "01",
    role: "Software Engineer III",
    company: "Zenarate",
    period: "Jan 2025 – Present",
    description:
      "Architecting the frontend for enterprise AI platforms — from GenAI authoring tools to real-time simulation workbenches. Full end-to-end ownership from system design to production.",
    highlights: [
      "Built GenAI Fast Authoring platform — reduced enterprise content creation from hours to minutes",
      "Built real-time AI Simulation Workbench with Deepgram, AWS Polly, ElevenLabs over WebSocket — sub-200ms perceived latency",
      "Engineered real-time UI state management over WebSocket, eliminating interaction lag in live AI sessions",
      "Led frontend architecture decisions in collaboration with backend and ML teams",
    ],
  },
  {
    id: "02",
    role: "Software Engineer II",
    company: "Zenarate",
    period: "Jan 2024 – Dec 2024",
    description:
      "Owned performance and reliability improvements across the core product, shipping critical real-time features used daily by enterprise clients.",
    highlights: [
      "Reduced perceived interaction latency by 70% via optimised WebSocket state management",
      "Improved page performance by 70% migrating legacy PHP/Flask views to React + TypeScript",
      "Cut issue resolution time by 40% with centralised error boundaries and real-time notification system",
      "Built AI-powered scorecard dashboards for learner performance metrics",
    ],
  },
  {
    id: "03",
    role: "Associate Software Developer",
    company: "Zenarate",
    period: "Jan 2022 – Dec 2023",
    description:
      "Laid the foundation for a scalable frontend — refactoring core modules, reducing technical debt, and improving team velocity.",
    highlights: [
      "Reduced feature development time by 30% by modularising large-scale React components",
      "Improved data fetch latency by 40% with a bulk API configuration model replacing N+1 patterns",
      "Reduced technical debt by 35% by re-engineering core UI modules",
    ],
  },
];

// Personal / open projects — shown with live + GitHub links
export const PROJECTS = [
  {
    id: "01",
    title: "AI Voice Notes",
    description:
      "Real-time voice transcription app with inline editing and local persistence. Built with React, TypeScript, Tailwind, and Web Speech API.",
    tags: ["React", "TypeScript", "Web Speech API", "Tailwind CSS"],
    liveUrl: "https://voice-notes.vinaybuilds.in",
    githubUrl: "https://github.com/VinaySinghal98/ai-voice-notes",
    status: "Live",
  },
];

// Professional / enterprise projects — text only, no links
export const ENTERPRISE_PROJECTS = [
  {
    id: "E1",
    title: "GenAI Simulation & Learning Workbench",
    description:
      "Complete frontend for an enterprise AI simulation platform enabling live voice and text interactions between learners and AI agents. Integrated Deepgram, AWS Polly, and ElevenLabs over WebSocket streams with sub-200ms perceived latency.",
    tags: ["React", "TypeScript", "WebSocket", "Deepgram SDK", "AWS Polly", "ElevenLabs", "Redux"],
  },
  {
    id: "E2",
    title: "AI Performance Analyzer Dashboard",
    description:
      "Real-time analytics dashboard for enterprise clients to track AI agent and learner metrics. Reduced end-to-end data latency by 35% via optimised Redux state management and WebSocket streaming architecture.",
    tags: ["React", "TypeScript", "Redux", "WebSocket", "AWS"],
  },
];
