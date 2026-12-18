// Sections shown in the main navigation. `id` is the element id and URL hash.
// The home page has more sections (overview, capabilities) that are
// reachable by scrolling; only the key destinations are in the nav.
export const sections = [
    { id: "fde", label: "FDE" },
    { id: "automation", label: "Automation" },
    { id: "experience", label: "Experience" },
    { id: "expertise", label: "Expertise" },
    { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
