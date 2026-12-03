export type Project = {
  number: string;
  slug: string;
  category: string;
  title: string;
  description: string;
  status: "ACTIVE" | "COMPLETED" | "RESEARCH";
  tags: string[];
  repoUrl?: string;
  longDescription?: string;
  target?: string;
  activity?: string;
  methodology?: string;
  objectives?: string[];
  approach?: string[];
  findings?: string[];
  links?: { label: string; href: string }[];
  started?: string;
  completed?: string;
};

export const projects: Project[] = [
  {
    number: "001",
    slug: "goedu-security-assessment",
    category: "SECURITY RESEARCH",
    title: "GoEdu — Website Security Assessment & Vulnerability Discovery",
    description:
      "Conducted security-related testing and analysis on the GoEdu platform, identified potential security issues during research, documented observations with technical evidence, and performed responsible disclosure communication.",
    status: "COMPLETED",
    tags: ["Web Security", "Responsible Disclosure", "Vulnerability Discovery", "Evidence Collection"],
    started: "2026",
    target: "GoEdu Learning Platform",
    activity: "Website security assessment and potential vulnerability analysis",
    methodology: "Security scanning, manual verification, and response header analysis",
    longDescription:
      "A focused website security assessment conducted on the GoEdu platform. During this independent research, security-related testing and analysis were executed to evaluate web application exposure and posture. Potential security issues identified during the testing were methodically recorded, technical evidence and scanning details were documented into structured archives, and observations were communicated through responsible disclosure channels.",
    objectives: [
      "Conduct authorized security assessment and analysis of the web application surface.",
      "Identify, observe, and distinguish detected scanner observations from manually validated findings.",
      "Document observations with clear reproduction evidence without disclosing sensitive operational details.",
      "Practice professional, responsible disclosure by communicating observations to relevant platform stakeholders.",
    ],
    approach: [
      "Security scanning combined with focused manual request analysis.",
      "Strict scope containment adhering to safe harbor and non-destructive testing boundaries.",
      "Preparation of technical evidence registers, scanning logs, and structured findings reports.",
      "Direct responsible communication and reporting to the instructor or platform stakeholders.",
    ],
    findings: [
      "Potential security issues identified and documented during platform testing.",
      "Observed surface configurations analyzed and compiled into a technical report.",
      "Technical evidence preserved in scanning details archives for review.",
      "Responsible disclosure communication conducted with platform stakeholders.",
    ],
  },
  {
    number: "002",
    slug: "jarvis-hybrid-ai",
    category: "AI-ASSISTED DEVELOPMENT",
    title: "JARVIS Hybrid AI Assistant",
    description:
      "An advanced AI assistant project combining multiple models and capabilities into a hybrid architecture for intelligent task automation and assistance.",
    status: "ACTIVE",
    tags: ["AI", "Machine Learning", "Python", "API Integration", "Automation"],
    repoUrl: "https://github.com/simplyshahriar/jarvis-hybrid-ai",
    started: "2025",
    longDescription:
      "JARVIS (Just A Rather Very Intelligent System) is a hybrid AI assistant that combines multiple model architectures to deliver intelligent task automation. The project explores prompt engineering, function calling, context management, and multi-model orchestration patterns for building practical AI-powered tools.",
    objectives: [
      "Build a hybrid AI system leveraging multiple model strengths.",
      "Implement robust context management and conversation state.",
      "Create extensible plugin/function-calling architecture.",
      "Design for reliability with fallback and error recovery.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/simplyshahriar/jarvis-hybrid-ai" }],
  },
  {
    number: "003",
    slug: "shahriar-ai",
    category: "AI-ASSISTED DEVELOPMENT",
    title: "Shahriar AI",
    description:
      "A personal AI development project exploring custom integrations, prompt workflows, and automated intelligence pipelines.",
    status: "ACTIVE",
    tags: ["AI", "Python", "Workflows", "Automation", "Research"],
    repoUrl: "https://github.com/simplyshahriar/shahriar-ai",
    started: "2025",
    longDescription:
      "Shahriar AI represents a series of explorations in custom AI integrations and workflow automation. This project serves as both a learning laboratory and a practical toolkit for applying AI capabilities to security research, content generation, and developer productivity.",
    objectives: [
      "Experiment with custom AI integrations and workflow patterns.",
      "Develop reusable components for prompt chaining and tool use.",
      "Build practical applications for security research assistance.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/simplyshahriar/shahriar-ai" }],
  },
  {
    number: "004",
    slug: "auris-electron",
    category: "SOFTWARE DEVELOPMENT",
    title: "Auris Electron Offline Music Player",
    description:
      "A cross-platform desktop music player built with Electron, featuring offline playback, library management, and a minimal interface design.",
    status: "COMPLETED",
    tags: ["Electron", "JavaScript", "Desktop App", "Audio", "Cross-Platform"],
    repoUrl: "https://github.com/simplyshahriar/auris-electron",
    started: "2024",
    longDescription:
      "Auris is a lightweight, offline-first music player designed for simplicity and performance. Built with Electron and modern web technologies, it provides a clean interface for managing local music libraries without requiring internet connectivity or account creation.",
    objectives: [
      "Create a performant offline audio player.",
      "Support common audio formats with smooth playback.",
      "Implement intuitive library management.",
      "Deliver a polished, minimal UI experience.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/simplyshahriar/auris-electron" }],
  },
  {
    number: "005",
    slug: "qr-attendance-system",
    category: "SOFTWARE DEVELOPMENT",
    title: "QR-Based Attendance System",
    description:
      "A web application for managing attendance via QR code scanning, with admin dashboard, reporting, and real-time tracking capabilities.",
    status: "COMPLETED",
    tags: ["Web Development", "QR Code", "Node.js", "Database", "Real-time"],
    repoUrl: "https://github.com/simplyshahriar/qr-attendance-system",
    started: "2024",
    completed: "2025",
    longDescription:
      "The QR Attendance System digitizes traditional roll-call processes using scannable QR codes. Administrators can generate session-specific codes, track check-ins in real time, export reports, and manage participants through an intuitive web dashboard.",
    objectives: [
      "Generate dynamic, session-bound QR codes.",
      "Record attendance with timestamp and device metadata.",
      "Provide administrative tools for reporting and exports.",
      "Ensure data integrity and privacy compliance.",
    ],
    approach: [
      "Backend API for QR generation and attendance recording.",
      "Real-time updates via WebSocket or polling.",
      "Role-based access control for administrators and participants.",
      "CSV/Excel export functionality for reporting.",
    ],
    findings: [
      "Fully functional QR-based attendance tracking system.",
      "Admin dashboard with real-time participant insights.",
      "Export capabilities for academic or organizational records.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/simplyshahriar/qr-attendance-system" }],
  },
];

export type ResearchNote = {
  number: string;
  slug: string;
  category: string;
  title: string;
  description: string;
};

export const researchNotes: ResearchNote[] = [
  {
    number: "001",
    slug: "web-application-security",
    category: "WEB SECURITY",
    title: "Introduction to Web Application Security",
    description:
      "Core concepts, common risks, testing methodology, and a structured learning path.",
  },
  {
    number: "002",
    slug: "osint-recon-fundamentals",
    category: "OSINT & RECON",
    title: "Reconnaissance and OSINT Fundamentals",
    description:
      "Research methodology, source verification, and responsible use of publicly available information.",
  },
  {
    number: "003",
    slug: "responsible-security-research",
    category: "METHODOLOGY",
    title: "Responsible Security Research",
    description:
      "Scope, authorization, evidence collection, clear reporting, and ethical boundaries.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getResearchNoteBySlug(slug: string): ResearchNote | undefined {
  return researchNotes.find((n) => n.slug === slug);
}
