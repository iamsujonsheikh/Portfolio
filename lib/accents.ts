// One color per engineering domain, used consistently across the site.
//   emerald → Forward Deployed Engineering (brand)
//   blue    → Full-stack product engineering
//   violet  → AI & LLM engineering
//   cyan    → Architecture & integrations
//   orange  → Deployment & production
//   amber / rose → extra automation domains
// Class strings are written out in full so Tailwind can find them.

export type Accent = "emerald" | "blue" | "violet" | "cyan" | "orange" | "amber" | "rose";

interface AccentStyle {
    /** Icon / text color */
    text: string;
    /** Tinted icon tile */
    tile: string;
    /** Solid dot / marker */
    dot: string;
    /** Raw color, for inline styles such as the expertise hover glow */
    hex: string;
}

export const accents: Record<Accent, AccentStyle> = {
    emerald: {
        text: "text-emerald-400",
        tile: "bg-emerald-400/10 text-emerald-400 ring-1 ring-emerald-400/25",
        dot: "bg-emerald-400",
        hex: "#34d399",
    },
    blue: {
        text: "text-blue-400",
        tile: "bg-blue-400/10 text-blue-400 ring-1 ring-blue-400/25",
        dot: "bg-blue-400",
        hex: "#60a5fa",
    },
    violet: {
        text: "text-violet-400",
        tile: "bg-violet-400/10 text-violet-400 ring-1 ring-violet-400/25",
        dot: "bg-violet-400",
        hex: "#a78bfa",
    },
    cyan: {
        text: "text-cyan-400",
        tile: "bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/25",
        dot: "bg-cyan-400",
        hex: "#22d3ee",
    },
    orange: {
        text: "text-orange-400",
        tile: "bg-orange-400/10 text-orange-400 ring-1 ring-orange-400/25",
        dot: "bg-orange-400",
        hex: "#fb923c",
    },
    amber: {
        text: "text-amber-300",
        tile: "bg-amber-300/10 text-amber-300 ring-1 ring-amber-300/25",
        dot: "bg-amber-300",
        hex: "#fcd34d",
    },
    rose: {
        text: "text-rose-400",
        tile: "bg-rose-400/10 text-rose-400 ring-1 ring-rose-400/25",
        dot: "bg-rose-400",
        hex: "#fb7185",
    },
};
