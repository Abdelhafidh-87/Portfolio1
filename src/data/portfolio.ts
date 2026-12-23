export const portfolio = {
  name: "Abdelhafidh",
  brand: "ABDELHAFIDH.DEV",
  role: "Software Engineer · Backend Developer",
  heroEyebrow: "SOFTWARE ENGINEER  |  BACKEND DEVELOPER",
  heroHeadline: [
    { before: "Building", accent: "Intelligent Systems." },
    { before: "Engineering", accent: "What’s Next." },
  ],
  heroDescription:
    "I'm a Software Engineer passionate about backend development, scalable systems, and Artificial Intelligence. I enjoy transforming complex problems into efficient, reliable, and intelligent solutions.",
  about:
    "I'm a Software Engineering student and developer interested in building reliable backend systems and exploring the possibilities of Artificial Intelligence and Machine Learning.\n\nMy focus is on designing efficient APIs, working with databases, developing scalable applications, and integrating intelligent solutions into real-world software.\n\nI enjoy learning new technologies, experimenting with ideas, and turning concepts into functional projects.",
  email: "abdelhafidh.amrane@example.com",
  githubUrl: "https://github.com/Abdelhafidh-87",
  linkedinUrl: "https://www.linkedin.com/in/abdelhafidh-amrane-18163129b",
  availability: "Available for opportunities",
  contactDescription:
    "I'm always interested in connecting with developers, exploring new ideas, and discussing opportunities to build something meaningful.",
} as const;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const highlights = [
  {
    number: "01",
    title: "Backend Engineering",
    description:
      "Designing APIs, databases, and scalable application architectures.",
    icon: "backend",
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description:
      "Exploring intelligent systems, predictive models, and AI-powered applications.",
    icon: "ai",
  },
  {
    number: "03",
    title: "Continuous Learning",
    description:
      "Always experimenting with new technologies and improving engineering skills.",
    icon: "learning",
  },
] as const;

export const stats = [
  { value: "8", suffix: "+", label: "Featured projects"},
  { value: "Multiple", suffix: "", label: "Technologies" },
  { value: "Always", suffix: "", label: "Learning" },
] as const;

export const skillGroups = [
  {
    title: "Programming Languages",
    index: "01",
    icon: "code",
    skills: ["Python", "JavaScript", "TypeScript", "Java", "C"],
  },
  {
    title: "Backend Development",
    index: "02",
    icon: "server",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Django",
      "REST APIs",
      "Authentication / JWT",
    ],
  },
  {
    title: "Databases",
    index: "03",
    icon: "database",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    title: "AI & Machine Learning",
    index: "04",
    icon: "ai",
    skills: [
      "Python for Data Science",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Machine Learning",
      "AI Agents",
      "LLM Integration",
    ],
  },
  {
    title: "DevOps & Tools",
    index: "05",
    icon: "tools",
    skills: ["Docker", "Kubernetes", "Git", "GitHub", "Linux", "Jenkins", "n8n"],
  },
] as const;

export type ProjectArtwork = "security" | "platform" | "voice" | "analytics" | "monitoring";

export type PortfolioProject = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  artwork: ProjectArtwork;
};

export const projects: PortfolioProject[] = [
  {
    number: "01",
    title: "Automated Code Security Scanner",
    category: "Backend Engineering / DevOps",
    description:
      "A containerized security scanning platform designed to automate code analysis, process scanning jobs, and manage findings through a scalable backend architecture.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "MinIO",
      "Docker",
      "Kubernetes",
      "Jenkins",
    ],
    githubUrl: "https://github.com/AymenZahed/automated-code-security-scanner",
    artwork: "security",
  },
  {
    number: "02",
    title: "Internship Management Platform",
    category: "Full-Stack Development",
    description:
      "A platform designed to simplify internship management by connecting students, companies, and administrators through a centralized application.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis"],
    githubUrl: "https://github.com/YOUR_USERNAME/internship-management-platform",
    artwork: "platform",
  },
  {
    number: "03",
    title: "AI-Powered Voice Assistant",
    category: "Artificial Intelligence",
    description:
      "An intelligent voice-based assistant designed to evaluate spoken English, provide feedback, and support language-learning interactions.",
    technologies: ["Python", "FastAPI", "NLP", "Speech Processing", "TTS"],
    githubUrl: "https://github.com/YOUR_USERNAME/ai-powered-voice-assistant",
    artwork: "voice",
  },
  {
    number: "04",
    title: "Job Market Analytics Platform",
    category: "Data Engineering / Analytics",
    description:
      "A data-driven platform for collecting, processing, and analyzing job market information to identify technology trends and employment opportunities.",
    technologies: ["Python", "Pandas", "FastAPI", "PostgreSQL", "Data Visualization"],
    githubUrl: "https://github.com/YOUR_USERNAME/job-market-analytics-platform",
    artwork: "analytics",
  },
  {
    number: "05",
    title: "API Monitoring Platform",
    category: "Backend Engineering",
    description:
      "A backend monitoring solution designed to track API availability, response times, and service reliability through automated health checks.",
    technologies: ["Node.js", "Python", "FastAPI", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/YOUR_USERNAME/api-monitoring-platform",
    artwork: "monitoring",
  },
];

export const education = [
  {
    title: "Software Engineering — Génie Logiciel",
    institution: "Université M'Hamed Bougara de Boumerdès (UMBB)",
    dateRange: "2022-2027",
    description: "",
  },
] as const;

export type ExperienceEntry = {
  title: string;
  organization: string;
  dateRange: string;
  description: string;
  type: "Internship" | "Technical experience" | "Certification" | "Contribution";
};

// Add only verified internships, experience, certifications, or contributions here.
export const experience: ExperienceEntry[] = [];

export const interests = [
  { title: "Artificial Intelligence", icon: "ai" },
  { title: "Open-source development", icon: "opensource" },
  { title: "Cloud-native technologies", icon: "cloud" },
  { title: "Software architecture", icon: "architecture" },
  { title: "Learning new technologies", icon: "learning" },
] as const;
