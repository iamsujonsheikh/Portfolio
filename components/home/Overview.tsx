import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader, { Em } from "@/components/ui/SectionHeader";
import { accents } from "@/lib/accents";
import { cn } from "@/lib/cn";
import { journey, overview } from "@/data/profile";

// Professional overview: philosophy and journey.
const Overview = () => {
    return (
        <Section id="overview" aria-labelledby="overview-title">
            <SectionHeader
                id="overview-title"
                label="Professional overview"
                title={
                    <>
                        Engineer first. <Em className="text-emerald-400">Close to the business.</Em>
                    </>
                }
            />

            <div className="grid gap-14 lg:grid-cols-12">
                {/* Journey */}
                <Reveal className="lg:col-span-4">
                    <h3 className="font-mono text-xs tracking-wide text-slate-500 uppercase">The path here</h3>
                    <ol className="relative mt-6 space-y-8 border-l border-white/10 pl-6">
                        {journey.map(({ role, where, period, accent, current }) => (
                            <li key={role} className="relative">
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        "absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full ring-4 ring-ink",
                                        accents[accent].dot,
                                    )}
                                />
                                <p className="font-mono text-xs text-slate-500">{period}</p>
                                <p className={cn("mt-1 text-lg font-semibold", current ? "text-white" : "text-slate-300")}>
                                    {role}
                                </p>
                                <p className={cn("text-sm", accents[accent].text)}>{where}</p>
                            </li>
                        ))}
                    </ol>
                </Reveal>

                {/* Philosophy + story */}
                <div className="lg:col-span-8">
                    <Reveal>
                        <blockquote className="border-l-2 border-emerald-400 pl-6 text-2xl leading-snug font-medium text-balance text-white sm:text-3xl">
                            “{overview.philosophy}”
                        </blockquote>
                    </Reveal>
                    <Reveal delay={0.08} className="mt-10 space-y-5 text-lg leading-relaxed text-pretty text-slate-400">
                        {overview.paragraphs.map((paragraph) => (
                            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                        ))}
                    </Reveal>
                </div>
            </div>

        </Section>
    );
};

export default Overview;
