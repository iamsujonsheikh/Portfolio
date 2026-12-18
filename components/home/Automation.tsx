import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader, { Em } from "@/components/ui/SectionHeader";
import { automationDomains } from "@/data/automation";
import { accents } from "@/lib/accents";
import { cn } from "@/lib/cn";
import { icons } from "@/lib/icons";

// AI & Automation Solutions: the automation areas, as a simple list.
const Automation = () => {
    return (
        <Section id="automation" aria-labelledby="automation-title">
            <SectionHeader
                id="automation-title"
                label="AI & automation solutions"
                title={
                    <>
                        Automation that <Em className="text-violet-400">removes repetitive work.</Em>
                    </>
                }
                description="I connect the tools you already use so repetitive tasks run on their own."
            />

            <Reveal>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {automationDomains.map(({ id, title, tagline, icon, accent }) => {
                        const Icon = icons[icon];
                        const a = accents[accent];
                        return (
                            <li
                                key={id}
                                className="group flex items-center gap-4 rounded-2xl sm:last:col-span-2 lg:last:col-span-3 border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]"
                            >
                                <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105", a.tile)}>
                                    <Icon aria-hidden="true" className="h-5 w-5" />
                                </span>
                                <div>
                                    <h3 className="font-semibold text-white">{title}</h3>
                                    <p className="mt-0.5 text-sm text-slate-400">{tagline}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </Reveal>
        </Section>
    );
};

export default Automation;
