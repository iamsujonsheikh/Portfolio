import { cn } from "@/lib/cn";

interface SectionProps {
    id?: string;
    className?: string;
    /** Classes for the inner width-limited container */
    innerClassName?: string;
    children: React.ReactNode;
    "aria-labelledby"?: string;
}

// Full-bleed, transparent section with a centered content column. The negative
// scroll margin cancels most of the top padding, so a nav jump lands the
// section header just below the fixed header.
const Section = ({ id, className, innerClassName, children, ...rest }: SectionProps) => (
    <section id={id} className={cn("relative -scroll-mt-20 text-slate-300 sm:-scroll-mt-28", className)} {...rest}>
        <div className={cn("mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32", innerClassName)}>{children}</div>
    </section>
);

export default Section;
