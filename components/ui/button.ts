import { cn } from "@/lib/cn";

type Variant = "primary" | "outline";
type Size = "md" | "lg";

const base =
    "group/btn inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-colors duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
    /** Emerald, for the main action */
    primary: "bg-brand-light text-ink hover:bg-emerald-300",
    /** Hairline button */
    outline: "border border-white/15 text-slate-100 hover:border-white/40 hover:bg-white/[0.04]",
};

const sizes: Record<Size, string> = {
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-5 text-[15px]",
};

// Shared button look for <Link>, <a> and <button>.
// It includes `inline-flex`, so hide responsively with a wrapper, not `hidden`.
export function buttonStyles(variant: Variant = "primary", size: Size = "md", className?: string) {
    return cn(base, variants[variant], sizes[size], className);
}
