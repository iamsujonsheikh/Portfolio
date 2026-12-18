import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeader, { Em } from "@/components/ui/SectionHeader";
import { fdeDefinition } from "@/data/fde";

// What is Forward Deployed Engineering? Definition and contrast.
const FdeExplained = () => {
    return (
        <Section id="fde" aria-labelledby="fde-title">
            <SectionHeader
                id="fde-title"
                label="FDE explained"
                title={
                    <>
                        What is <Em>Forward Deployed</Em> Engineering?
                    </>
                }
            />

            <div className="grid gap-12 lg:grid-cols-12">
                <Reveal className="lg:col-span-7">
                    <p className="text-xl leading-relaxed text-pretty text-slate-200 sm:text-2xl">{fdeDefinition.lead}</p>
                    <p className="mt-6 leading-relaxed text-slate-400">{fdeDefinition.detail}</p>
                </Reveal>

                {/* Traditional vs FDE */}
                <Reveal delay={0.1} className="lg:col-span-5">
                    <table className="w-full text-left text-sm">
                        <caption className="sr-only">How a Forward Deployed Engineer differs from a traditional engineer</caption>
                        <thead>
                            <tr className="border-b border-white/15 font-mono text-[11px] tracking-wider uppercase">
                                <th scope="col" className="pb-3 font-normal text-slate-500">Traditional engineer</th>
                                <th scope="col" className="pb-3 font-normal text-emerald-300">Forward deployed</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fdeDefinition.contrast.map(({ traditional, fde }) => (
                                <tr key={fde} className="border-b border-white/[0.07]">
                                    <td className="py-3.5 pr-4 text-slate-500">{traditional}</td>
                                    <td className="py-3.5 text-slate-100">{fde}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Reveal>
            </div>
        </Section>
    );
};

export default FdeExplained;
