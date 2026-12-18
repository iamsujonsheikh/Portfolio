// "AI & Automation Solutions": engineering capabilities and solution concepts.
// IMPORTANT: these describe what can be built, not shipped client products.
import type { Accent } from "@/lib/accents";
import type { IconKey } from "@/lib/icons";

export interface AutomationDomain {
    id: string;
    title: string;
    accent: Accent;
    icon: IconKey;
    /** One plain-language line shown under the title */
    tagline: string;
}

export const automationDomains: AutomationDomain[] = [
    {
        id: "voice",
        title: "Voice AI Automation",
        accent: "cyan",
        icon: "voice",
        tagline: "Answer calls and book appointments, 24/7",
    },
    {
        id: "marketing",
        title: "Marketing & Advertising Automation",
        accent: "orange",
        icon: "marketing",
        tagline: "Create ads and weekly reports automatically",
    },
    {
        id: "sales",
        title: "Sales & CRM Automation",
        accent: "blue",
        icon: "sales",
        tagline: "Catch, qualify and follow up every lead",
    },
    {
        id: "communication",
        title: "Communication Automation",
        accent: "emerald",
        icon: "chat",
        tagline: "Instant replies on WhatsApp, Telegram and email",
    },
    {
        id: "social",
        title: "Social Media Automation",
        accent: "rose",
        icon: "social",
        tagline: "Plan, post and reply across platforms",
    },
    {
        id: "commerce",
        title: "E-commerce Automation",
        accent: "amber",
        icon: "commerce",
        tagline: "Orders, stock, delivery and invoices on autopilot",
    },
    {
        id: "agents",
        title: "AI Agents & Intelligent Workflows",
        accent: "violet",
        icon: "agent",
        tagline: "AI assistants that finish multi-step tasks",
    },
];
