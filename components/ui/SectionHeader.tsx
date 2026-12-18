import { cn } from "@/lib/cn";
import Reveal from "./Reveal";

interface SectionHeaderProps {
    /** Short mono label, e.g. "FDE explained" */
    label: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    id?: string;
}

// Editorial section header: a hairline rule carrying the label,
// then a large title with an optional description in a side column.
const SectionHeader = ({ label, title, description, id }: SectionHeaderProps) => {
    return (
        <Reveal className="mb-14 sm:mb-20">
            <SectionLabel>{label}</SectionLabel>
            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
                <h2
                    id={id}
                    className={cn(
                        "text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl",
                        description ? "lg:col-span-7" : "lg:col-span-10",
                    )}
                >
                    {title}
                </h2>
                {description && (
                    <p className="text-base leading-relaxed text-pretty text-slate-400 sm:text-lg lg:col-span-5 lg:pb-2">{description}</p>
                )}
            </div>
        </Reveal>
    );
};

export default SectionHeader;

/** The hairline rule and mono label above a section title. */
export const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <p className="border-t border-white/15 pt-4 font-mono text-xs tracking-wide text-slate-500 uppercase">{children}</p>
);

/** Colored emphasis for one or two words inside a heading. */
export const Em = ({ children, className = "text-brand-light" }: { children: React.ReactNode; className?: string }) => (
    <span className={className}>{children}</span>
);
