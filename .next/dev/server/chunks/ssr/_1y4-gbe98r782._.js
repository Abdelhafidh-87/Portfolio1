module.exports = [
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-rsc] (ecmascript)").vendored['react-rsc'].ReactJsxDevRuntime;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "metadata",
    ()=>metadata,
    "viewport",
    ()=>viewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/portfolio.ts [app-rsc] (ecmascript)");
;
;
;
const description = "Software engineer focused on backend development, scalable systems, Artificial Intelligence, and practical software that solves real problems.";
const siteUrl = process.env.SITE_URL;
const metadata = {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    alternates: siteUrl ? {
        canonical: "/"
    } : undefined,
    title: {
        default: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["portfolio"].brand} — Software Engineer & AI Developer`,
        template: `%s | ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["portfolio"].brand}`
    },
    description,
    applicationName: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["portfolio"].brand,
    keywords: [
        "Software Engineer",
        "Backend Developer",
        "Artificial Intelligence",
        "Machine Learning",
        "Python",
        "FastAPI",
        "PostgreSQL"
    ],
    openGraph: {
        ...siteUrl ? {
            url: siteUrl
        } : {},
        type: "website",
        title: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["portfolio"].brand} — Software Engineer & AI Developer`,
        description,
        siteName: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["portfolio"].brand,
        locale: "en_US"
    },
    twitter: {
        card: "summary_large_image",
        title: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$portfolio$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["portfolio"].brand} — Software Engineer & AI Developer`,
        description
    },
    icons: {
        icon: "/icon.svg",
        shortcut: "/icon.svg"
    },
    robots: {
        index: true,
        follow: true
    }
};
const viewport = {
    themeColor: "#0A0A0A",
    colorScheme: "dark"
};
function RootLayout({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            children: children
        }, void 0, false, {
            fileName: "[project]/src/app/layout.tsx",
            lineNumber: 53,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/layout.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/data/portfolio.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "education",
    ()=>education,
    "experience",
    ()=>experience,
    "highlights",
    ()=>highlights,
    "interests",
    ()=>interests,
    "navigation",
    ()=>navigation,
    "portfolio",
    ()=>portfolio,
    "projects",
    ()=>projects,
    "skillGroups",
    ()=>skillGroups,
    "stats",
    ()=>stats
]);
const portfolio = {
    name: "Abdelhafidh",
    brand: "ABDELHAFIDH.DEV",
    role: "Software Engineer · Backend Developer",
    heroEyebrow: "SOFTWARE ENGINEER  |  BACKEND DEVELOPER",
    heroHeadline: [
        {
            before: "Building",
            accent: "Intelligent Systems."
        },
        {
            before: "Engineering",
            accent: "What’s Next."
        }
    ],
    heroDescription: "I'm a Software Engineer passionate about backend development, scalable systems, and Artificial Intelligence. I enjoy transforming complex problems into efficient, reliable, and intelligent solutions.",
    about: "I'm a Software Engineering student and developer interested in building reliable backend systems and exploring the possibilities of Artificial Intelligence and Machine Learning.\n\nMy focus is on designing efficient APIs, working with databases, developing scalable applications, and integrating intelligent solutions into real-world software.\n\nI enjoy learning new technologies, experimenting with ideas, and turning concepts into functional projects.",
    email: "abdelhafidh.amrane@example.com",
    githubUrl: "https://github.com/Abdelhafidh-87",
    linkedinUrl: "https://www.linkedin.com/in/abdelhafidh-amrane-18163129b",
    availability: "Available for opportunities",
    contactDescription: "I'm always interested in connecting with developers, exploring new ideas, and discussing opportunities to build something meaningful."
};
const navigation = [
    {
        label: "Home",
        href: "#home"
    },
    {
        label: "About",
        href: "#about"
    },
    {
        label: "Skills",
        href: "#skills"
    },
    {
        label: "Projects",
        href: "#projects"
    },
    {
        label: "Experience",
        href: "#experience"
    },
    {
        label: "Contact",
        href: "#contact"
    }
];
const highlights = [
    {
        number: "01",
        title: "Backend Engineering",
        description: "Designing APIs, databases, and scalable application architectures.",
        icon: "backend"
    },
    {
        number: "02",
        title: "AI & Machine Learning",
        description: "Exploring intelligent systems, predictive models, and AI-powered applications.",
        icon: "ai"
    },
    {
        number: "03",
        title: "Continuous Learning",
        description: "Always experimenting with new technologies and improving engineering skills.",
        icon: "learning"
    }
];
const stats = [
    {
        value: "8",
        suffix: "+",
        label: "Featured projects"
    },
    {
        value: "Multiple",
        suffix: "",
        label: "Technologies"
    },
    {
        value: "Always",
        suffix: "",
        label: "Learning"
    }
];
const skillGroups = [
    {
        title: "Programming Languages",
        index: "01",
        icon: "code",
        skills: [
            "Python",
            "JavaScript",
            "TypeScript",
            "Java",
            "C"
        ]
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
            "Authentication / JWT"
        ]
    },
    {
        title: "Databases",
        index: "03",
        icon: "database",
        skills: [
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Redis"
        ]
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
            "LLM Integration"
        ]
    },
    {
        title: "DevOps & Tools",
        index: "05",
        icon: "tools",
        skills: [
            "Docker",
            "Kubernetes",
            "Git",
            "GitHub",
            "Linux",
            "Jenkins",
            "n8n"
        ]
    }
];
const projects = [
    {
        number: "01",
        title: "Automated Code Security Scanner",
        category: "Backend Engineering / DevOps",
        description: "A containerized security scanning platform designed to automate code analysis, process scanning jobs, and manage findings through a scalable backend architecture.",
        technologies: [
            "Python",
            "FastAPI",
            "PostgreSQL",
            "Redis",
            "MinIO",
            "Docker",
            "Kubernetes",
            "Jenkins"
        ],
        githubUrl: "https://github.com/AymenZahed/automated-code-security-scanner",
        artwork: "security"
    },
    {
        number: "02",
        title: "Internship Management Platform",
        category: "Full-Stack Development",
        description: "A platform designed to simplify internship management by connecting students, companies, and administrators through a centralized application.",
        technologies: [
            "React",
            "Node.js",
            "Express",
            "PostgreSQL",
            "Prisma",
            "Redis"
        ],
        githubUrl: "https://github.com/YOUR_USERNAME/internship-management-platform",
        artwork: "platform"
    },
    {
        number: "03",
        title: "AI-Powered Voice Assistant",
        category: "Artificial Intelligence",
        description: "An intelligent voice-based assistant designed to evaluate spoken English, provide feedback, and support language-learning interactions.",
        technologies: [
            "Python",
            "FastAPI",
            "NLP",
            "Speech Processing",
            "TTS"
        ],
        githubUrl: "https://github.com/YOUR_USERNAME/ai-powered-voice-assistant",
        artwork: "voice"
    },
    {
        number: "04",
        title: "Job Market Analytics Platform",
        category: "Data Engineering / Analytics",
        description: "A data-driven platform for collecting, processing, and analyzing job market information to identify technology trends and employment opportunities.",
        technologies: [
            "Python",
            "Pandas",
            "FastAPI",
            "PostgreSQL",
            "Data Visualization"
        ],
        githubUrl: "https://github.com/YOUR_USERNAME/job-market-analytics-platform",
        artwork: "analytics"
    },
    {
        number: "05",
        title: "API Monitoring Platform",
        category: "Backend Engineering",
        description: "A backend monitoring solution designed to track API availability, response times, and service reliability through automated health checks.",
        technologies: [
            "Node.js",
            "Python",
            "FastAPI",
            "PostgreSQL",
            "Docker"
        ],
        githubUrl: "https://github.com/YOUR_USERNAME/api-monitoring-platform",
        artwork: "monitoring"
    }
];
const education = [
    {
        title: "Software Engineering — Génie Logiciel",
        institution: "Université M'Hamed Bougara de Boumerdès (UMBB)",
        dateRange: "2022-2027",
        description: ""
    }
];
const experience = [];
const interests = [
    {
        title: "Artificial Intelligence",
        icon: "ai"
    },
    {
        title: "Open-source development",
        icon: "opensource"
    },
    {
        title: "Cloud-native technologies",
        icon: "cloud"
    },
    {
        title: "Software architecture",
        icon: "architecture"
    },
    {
        title: "Learning new technologies",
        icon: "learning"
    }
];
}),
];

//# sourceMappingURL=_1y4-gbe98r782._.js.map