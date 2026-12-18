import { cn } from "@/lib/cn";

// Small mono tags, e.g. a tech stack.
const TagList = ({ items, className }: { items: string[]; className?: string }) => (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
        {items.map((item) => (
            <li key={item} className="rounded-sm border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300">
                {item}
            </li>
        ))}
    </ul>
);

export default TagList;
