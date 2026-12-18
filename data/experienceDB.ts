import { IExperience } from "@/types";

// Newest first. Only company, role, period and summary are required.
// Everything else (about, responsibilities, highlights, technologies) shows up
// on the card automatically as soon as you add it. Only write things that are true
// and that you can talk about in an interview.
const experienceDB: IExperience[] = [
    {
        id: "neutralogy",
        company: "Neutralogy",
        // url: "https://...",  add the company website here
        role: "Forward Deployed Engineer",
        // Replace with your real start date, e.g. "January 2026 – Present"
        period: "Present",
        current: true,
        summary:
            "Working as a Forward Deployed Engineer: embedding with customers, understanding their workflows and shipping AI-powered solutions into production.",
        responsibilities: [
            "Work directly with customers to scope problems and turn them into deployed software.",
            "Build and integrate LLM features, including RAG pipelines and local / self-hosted models.",
            "Own delivery end to end, from prototype to production and iteration on real feedback.",
        ],
        technologies: ["TypeScript", "Next.js", "Node.js", "Python", "LLM APIs", "Ollama", "RAG", "Docker"],
    },
    {
        id: "ziarah",
        company: "Ziarah.ai",
        url: "https://ziarah.ai/en",
        role: "Full Stack Developer",
        type: "Contract",
        period: "June 2025 – November 2025 · 6 months",
        summary: "Contract role at a Dubai-based travel booking agency.",
        responsibilities: [
            "Primarily maintained the frontend.",
            "Occasionally handled backend tasks.",
        ],
    },
    {
        id: "buddydevs",
        company: "BuddyDevs",
        url: "https://buddydevs.com/",
        role: "Frontend Developer",
        period: "February 2023 – February 2025 · 2 years",
        summary: "Worked as a Frontend Developer for 2 years.",
        responsibilities: ["Built clean and engaging user interfaces."],
    },
];

// Freelance work overlaps with the roles above, so it is kept separate and
// shown last in the Experience section.
export const freelanceWork: IExperience = {
    id: "freelance",
    company: "Local & foreign clients",
    role: "Freelance Developer",
    // Replace with real dates if you like, e.g. "2022 – Present"
    period: "Multiple projects",
    summary: "Delivered work for 150+ local and foreign clients, from the first conversation to launch.",
};

export default experienceDB;