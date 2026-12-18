import SkillLogo from "@/components/common/SkillLogo";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import skillsDB, { skillCategories } from "@/data/skillsDB";
import { accents } from "@/lib/accents";
import { cn } from "@/lib/cn";
import { icons } from "@/lib/icons";
import type { SkillCategory } from "@/types";

const levels = ["Familiar", "Familiar", "Comfortable", "Proficient", "Expert"];

// Bento layout: AI leads, the rest fill balanced rows (6-column grid on large screens).
const spans: Record<SkillCategory, string> = {
    ai: "md:col-span-2 lg:col-span-4",
    automation: "lg:col-span-2",
    frontend: "lg:col-span-2",
    backend: "lg:col-span-2",
    data: "lg:col-span-2",
    infra: "lg:col-span-3",
    tools: "lg:col-span-3",
};

// Technical expertise as a bento grid of domains. Skills rated 4–5 are
// highlighted in the domain colour; the exact level is in
// the tooltip and the accessible name.
const Expertise = () => {
    return (
        <Section id="expertise" aria-labelledby="expertise-title">
            <SectionHeader
                id="expertise-title"
                label="Technical expertise"
                title="The working toolkit."
                description="The tools I use to design, build and ship, grouped by domain."
            />

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
                {skillCategories.map(({ value, label, accent, icon, note }, index) => {
                    const skills = skillsDB.filter((skill) => skill.category === value).sort((x, y) => y.rating - x.rating);
                    if (skills.length === 0) return null;
                    const a = accents[accent];
                    const Icon = icons[icon];
                    return (
                        <Reveal
                            key={value}
                            delay={(index % 3) * 0.06}
                            className={cn(
                                "group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/20",
                                spans[value],
                            )}
                        >
                            {/* Domain glow on hover */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                                style={{ background: `${a.hex}26` }}
                            />

                            <div className="relative flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3.5">
                                    <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", a.tile)}>
                                        <Icon aria-hidden="true" className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <h3 className="font-semibold text-white sm:text-lg">{label}</h3>
                                        <p className="text-sm text-slate-500">{note}</p>
                                    </div>
                                </div>
                                <span className="font-mono text-xs text-slate-600">{String(skills.length).padStart(2, "0")}</span>
                            </div>

                            <ul className="relative mt-6 flex flex-wrap gap-2">
                                {skills.map((skill) => {
                                    const core = skill.rating >= 4;
                                    return (
                                        <li
                                            key={skill.id}
                                            title={levels[skill.rating - 1]}
                                            className={cn(
                                                "inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-2 text-sm transition-colors duration-200",
                                                core ? a.tile : "bg-white/[0.04] text-slate-300 ring-1 ring-white/10 hover:ring-white/25",
                                            )}
                                        >
                                            <SkillLogo skill={skill} size={18} className="h-4.5 w-4.5" iconClassName={core ? undefined : a.text} onDark />
                                            {skill.title}
                                            <span className="sr-only">: {levels[skill.rating - 1]}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </Reveal>
                    );
                })}
            </div>
        </Section>
    );
};

export default Expertise;
