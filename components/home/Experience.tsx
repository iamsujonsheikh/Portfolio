import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import TagList from "@/components/ui/TagList";
import experienceDB, { freelanceWork } from "@/data/experienceDB";
import { cn } from "@/lib/cn";
import type { IExperience } from "@/types";

const Entry = ({ job, index }: { job: IExperience; index: number }) => {
    const lists = [
        { title: job.current ? "What I do" : "What I did", items: job.responsibilities },
        { title: "Results", items: job.highlights },
    ];

    return (
        <li className="relative grid gap-6 border-t border-white/12 py-10 lg:grid-cols-12 lg:gap-10">
            {job.current && <span aria-hidden="true" className="absolute top-0 left-0 h-0.5 w-24 bg-emerald-400" />}

            {/* Meta column */}
            <Reveal className="lg:col-span-4">
                <p className="font-mono text-xs text-slate-500">
                    {String(index + 1).padStart(2, "0")} · {job.period}
                </p>
                <p className="mt-3 text-lg font-semibold">
                    {job.url ? (
                        <a
                            href={job.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-white underline decoration-white/25 underline-offset-4 hover:decoration-white"
                        >
                            {job.company}
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </a>
                    ) : (
                        <span className="text-white">{job.company}</span>
                    )}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                    {job.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-sm bg-emerald-400/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300 ring-1 ring-emerald-400/25">
                            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-400 motion-reduce:animate-none" />
                            Current role
                        </span>
                    )}
                    {job.type && (
                        <span className="rounded-sm px-2 py-0.5 font-mono text-[11px] text-slate-400 ring-1 ring-white/12">{job.type}</span>
                    )}
                </div>
            </Reveal>

            {/* Content column */}
            <Reveal delay={0.06} className="lg:col-span-8">
                <h3 className={cn("text-2xl font-semibold tracking-tight sm:text-3xl", job.current ? "text-white" : "text-slate-200")}>
                    {job.role}
                </h3>
                {job.about && <p className="mt-2 text-sm text-slate-500 italic">{job.about}</p>}
                <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">{job.summary}</p>

                {lists.map(({ title, items }) =>
                    items && items.length > 0 ? (
                        <div key={title} className="mt-6">
                            <h4 className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">{title}</h4>
                            <ul className="mt-2.5 space-y-1.5">
                                {items.map((item) => (
                                    <li key={item} className="flex gap-2.5 text-[15px] text-slate-300">
                                        <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-white/30" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : null,
                )}

                {job.technologies && job.technologies.length > 0 && <TagList items={job.technologies} className="mt-6" />}
            </Reveal>
        </li>
    );
};

// Professional experience as an editorial ledger, newest first.
const Experience = () => {
    const jobs = [...experienceDB, freelanceWork];

    return (
        <Section id="experience" aria-labelledby="experience-title">
            <SectionHeader
                id="experience-title"
                label="Professional experience"
                title="From interfaces to forward deployed."
                description="A frontend foundation, full-stack delivery and now customer-facing engineering at Neutralogy."
            />
            <ol className="border-b border-white/12">
                {jobs.map((job, index) => (
                    <Entry key={job.id} job={job} index={index} />
                ))}
            </ol>
        </Section>
    );
};

export default Experience;
