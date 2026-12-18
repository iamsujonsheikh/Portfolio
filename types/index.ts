export type SkillCategory = 'frontend' | 'backend' | 'data' | 'ai' | 'automation' | 'infra' | 'tools';

export type SkillRating = 1 | 2 | 3 | 4 | 5;

export interface ISkills {
    id: number;
    title: string;
    /** Logo in /public/assets/skills. Leave out and set `icon` instead when there is no logo. */
    img?: string;
    /** Logo is dark/black: shown inverted on dark backgrounds */
    darkLogo?: boolean;
    /** Icon key from lib/icons.ts, used when there is no logo image */
    icon?: import("@/lib/icons").IconKey;
    category: SkillCategory
    rating: SkillRating;
};

export interface IExperience {
    id: string;
    company: string;
    /** Company website (optional) */
    url?: string;
    role: string;
    /** e.g. "Contract" or "Full-time" (optional) */
    type?: string;
    /** Dates or duration, shown exactly as written */
    period: string;
    /** Marks the role you hold now (shows a "Current role" badge) */
    current?: boolean;
    /** What the company does (one line, optional) */
    about?: string;
    /** One or two sentences about your role */
    summary: string;
    /** What you worked on, e.g. "Built the checkout flow". Shown as "What I did" */
    responsibilities?: string[];
    /** Concrete results, e.g. "Cut page load time by 40%". Only add real ones. Shown as "Results" */
    highlights?: string[];
    technologies?: string[];
};