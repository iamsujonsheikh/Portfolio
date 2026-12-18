import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import TagList from "@/components/ui/TagList";
import { capabilities } from "@/data/profile";
import { accents } from "@/lib/accents";
import { cn } from "@/lib/cn";
import { icons } from "@/lib/icons";

// Engineering capabilities, presented as an editorial index (rows, not cards).
const Capabilities = () => {
    return (
        <Section id="capabilities" className="scroll-mt-0!" innerClassName="pt-0 sm:pt-0" aria-labelledby="capabilities-title">
            <SectionHeader
                id="capabilities-title"
                label="Engineering capabilities"
                title="Five capabilities, one accountable engineer."
                description="Each colour marks a domain and stays consistent across the site, from the automation work to the expertise map."
            />

            <ol className="border-t border-white/15">
                {capabilities.map(({ title, accent, icon, description, stack }, index) => {
                    const Icon = icons[icon];
                    const a = accents[accent];
                    return (
                        <li key={title} className="group relative border-b border-white/10">
                            <span
                                aria-hidden="true"
                                className={cn("absolute top-0 left-0 h-full w-0.5 origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100", a.dot)}
                            />
                            <Reveal delay={index * 0.05} className="grid gap-5 py-8 sm:grid-cols-12 sm:items-start sm:gap-8 sm:pl-6">
                                <div className="flex items-center gap-4 sm:col-span-5">
                                    <span className="font-mono text-xs text-slate-500">0{index + 1}</span>
                                    <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-md", a.tile)}>
                                        <Icon aria-hidden="true" className="h-5 w-5" />
                                    </span>
                                    <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{title}</h3>
                                </div>
                                <p className="leading-relaxed text-slate-400 sm:col-span-4">{description}</p>
                                <TagList items={stack} className="sm:col-span-3 sm:justify-end" />
                            </Reveal>
                        </li>
                    );
                })}
            </ol>
        </Section>
    );
};

export default Capabilities;
