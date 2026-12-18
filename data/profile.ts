// Personal content for the home page. Edit the text here; components read it.
// Rule: everything here must be true and something you can talk about in an interview.
import type { Accent } from "@/lib/accents";
import type { IconKey } from "@/lib/icons";

export const profile = {
    /** Portrait shown in the header (host must be allowed in next.config.ts). */
    portrait: "https://i.ibb.co.com/SX5K5PSW/pic.png",
    intro:
        "Forward Deployed Engineer at Neutralogy. I work alongside customers to understand how their business actually runs, then design, build, integrate and deploy the solution: full-stack products, AI-powered automation and the systems that connect them.",
};

/** Stats under the hero. */
export const stats = [
    { value: "5+", label: "Years engineering software" },
    { value: "3", label: "Companies" },
    { value: "150+", label: "Local & foreign clients" },
];

// ─── Professional overview ────────────────────────────────────────────

export const overview = {
    philosophy: "Software only matters once it is solving a real problem, in production, for the people who use it.",
    paragraphs: [
        "I started as a Frontend Developer, spending 2 years at BuddyDevs building clean, engaging user interfaces. From there I moved across the stack, working with the MERN stack on both frontend and backend, and then as a Full Stack Developer at Ziarah.ai, a Dubai-based travel booking agency, on a 6-month contract.",
        "Along the way I delivered work for 150+ local and foreign clients as a freelance developer, which taught me the part no tutorial covers: talking to the people who have the problem, and turning what they say into software that works for them.",
        "Today I'm a Forward Deployed Engineer at Neutralogy. I combine that full-stack foundation with AI and automation to design, build and deploy complete solutions, close to the customer.",
    ],
};

/** The career path, from foundation to current role. */
export const journey: { role: string; where: string; period: string; accent: Accent; current?: boolean }[] = [
    { role: "Frontend Developer", where: "BuddyDevs", period: "2023 – 2025", accent: "blue" },
    { role: "Full Stack Developer", where: "Ziarah.ai · contract", period: "2025", accent: "cyan" },
    { role: "Forward Deployed Engineer", where: "Neutralogy", period: "Now", accent: "emerald", current: true },
];

// ─── Engineering capabilities ─────────────────────────────────────────

export const capabilities: {
    title: string;
    accent: Accent;
    icon: IconKey;
    description: string;
    stack: string[];
}[] = [
    {
        title: "Forward Deployed Engineering",
        accent: "emerald",
        icon: "fde",
        description:
            "Working directly with customers and stakeholders to discover the real problem, map their systems and deliver a working solution in their environment.",
        stack: ["Discovery", "Stakeholder communication", "Solution delivery"],
    },
    {
        title: "Full-Stack Product Engineering",
        accent: "blue",
        icon: "layers",
        description:
            "Complete products from interface to database: fast, accessible frontends and the APIs and services behind them.",
        stack: ["Next.js", "React", "Node.js", "NestJS", "MongoDB", "PostgreSQL"],
    },
    {
        title: "AI & Business Automation",
        accent: "violet",
        icon: "brain",
        description:
            "Putting LLMs to work: AI features, agents, RAG over company data and automated workflows that remove repetitive work.",
        stack: ["LLM APIs", "RAG", "AI agents", "Ollama", "Vercel AI SDK"],
    },
    {
        title: "System Architecture & Integrations",
        accent: "cyan",
        icon: "network",
        description:
            "Designing how the pieces fit: data models, API contracts, third-party services and the integrations between existing systems.",
        stack: ["REST APIs", "Webhooks", "MCP", "Prisma", "Zod"],
    },
    {
        title: "Production Deployment",
        accent: "orange",
        icon: "rocket",
        description:
            "Getting it live and keeping it healthy: deployment, configuration, testing and continuous improvement.",
        stack: ["Vercel", "Docker", "Linux", "CI/CD", "AWS"],
    },
];
