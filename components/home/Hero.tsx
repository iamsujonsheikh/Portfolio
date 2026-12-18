import Link from "next/link";
import { ArrowDownRight, ArrowRight, FileText, Sparkles } from "lucide-react";
import SocialLinks from "@/components/common/SocialLinks";
import { buttonStyles } from "@/components/ui/button";
import Reveal from "@/components/ui/Reveal";
import { profile, stats } from "@/data/profile";
import { resumeUrl } from "@/data/Socials";
import ParticleField from "./ParticleField";
import TextRotator from "./TextRotator";

const outcomes = ["AI automation.", "full-stack products.", "system integrations.", "production software."];

const heroButton = "h-13! rounded-full! px-7! text-base!";
const glassButton = buttonStyles("outline", "lg", `${heroButton} bg-white/[0.04] backdrop-blur-md`);
const engineerGradient = "bg-gradient-to-r from-emerald-300 via-emerald-400 to-cyan-300 bg-clip-text text-transparent";

const Hero = () => {
    return (
        <section id="home" className="relative isolate overflow-hidden">
            {/* Atmosphere: particle network and aurora (grain comes from SiteBackground) */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
                <ParticleField className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_75%_55%_at_50%_30%,black,transparent)]" />
                <div className="absolute -top-[35%] left-1/2 h-[90vh] w-[140vw] -translate-x-1/2 animate-aurora bg-[radial-gradient(ellipse_at_center,rgb(16_185_129/0.28),rgb(6_182_212/0.10)_40%,transparent_70%)] blur-3xl motion-reduce:animate-none" />
                <div className="absolute top-[10%] -left-[15%] h-[60vh] w-[45vw] bg-[radial-gradient(circle,rgb(139_92_246/0.12),transparent_65%)] blur-3xl" />
                <div className="absolute top-[5%] -right-[15%] h-[60vh] w-[45vw] bg-[radial-gradient(circle,rgb(6_182_212/0.10),transparent_65%)] blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-6xl px-5 pt-36 pb-4 sm:px-8 sm:pt-44 sm:pb-8">
                {/* Copy */}
                <div className="flex flex-col items-center text-center">
                    <Reveal>
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] py-1.5 pr-4 pl-1.5 text-sm text-emerald-200 shadow-[0_0_30px_-8px_rgb(16_185_129/0.6)] backdrop-blur-md">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/15">
                                <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-emerald-300" />
                            </span>
                            Discover <span className="text-emerald-400/60">→</span> Design <span className="text-emerald-400/60">→</span> Build{" "}
                            <span className="text-emerald-400/60">→</span> Deploy
                        </span>
                    </Reveal>

                    <Reveal delay={0.06}>
                        <h1 className="mt-8 text-[3.4rem] leading-[0.9] font-semibold tracking-[-0.05em] sm:text-8xl lg:text-[8.5rem]">
                            <span className="bg-gradient-to-b from-white via-white to-slate-400/80 bg-clip-text text-transparent">Forward Deployed</span>
                            <br />
                            <span className="relative inline-block">
                                <span aria-hidden="true" className={`absolute inset-0 ${engineerGradient} opacity-70 blur-2xl`}>
                                    Engineer.
                                </span>
                                <span className={`relative ${engineerGradient}`}>Engineer.</span>
                            </span>
                        </h1>
                    </Reveal>

                    <Reveal delay={0.12}>
                        <p className="mt-9 text-xl text-slate-200 sm:text-3xl">
                            I turn business problems into{" "}
                            <TextRotator
                                words={outcomes}
                                className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text font-semibold whitespace-nowrap text-transparent"
                            />
                        </p>
                        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-pretty text-slate-400 sm:text-lg">{profile.intro}</p>
                    </Reveal>

                    <Reveal delay={0.18} className="mt-10 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/#fde"
                            className={buttonStyles(
                                "primary",
                                "lg",
                                `relative overflow-hidden ${heroButton} shadow-[0_0_0_1px_rgb(52_211_153/0.5),0_10px_40px_-6px_rgb(16_185_129/0.7)] hover:shadow-[0_0_0_1px_rgb(52_211_153/0.7),0_12px_50px_-4px_rgb(16_185_129/0.85)]`,
                            )}
                        >
                            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/45 to-transparent motion-reduce:hidden" />
                            <span className="relative">See how I work</span>
                            <ArrowDownRight aria-hidden="true" className="relative h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
                        </Link>
                        <Link href="/#contact" className={glassButton}>
                            Get in touch
                            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                        </Link>
                        {resumeUrl && (
                            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={glassButton}>
                                <FileText aria-hidden="true" className="h-4 w-4" />
                                Resume
                            </a>
                        )}
                    </Reveal>

                    <Reveal delay={0.24} className="mt-7">
                        <SocialLinks />
                    </Reveal>

                    {/* Stats */}
                    <Reveal delay={0.28} className="mt-14 w-full max-w-3xl">
                        <dl className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/[0.08] bg-white/[0.025] py-5 backdrop-blur-md sm:py-6">
                            {stats.map(({ value, label }) => (
                                <div key={label} className="flex flex-col items-center px-2 text-center">
                                    <dt className="order-2 mt-1.5 font-mono text-[10px] leading-snug tracking-wide text-slate-500 uppercase sm:text-[11px]">{label}</dt>
                                    <dd className="order-1 bg-gradient-to-br from-white to-emerald-200 bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-5xl">
                                        {value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                </div>

            </div>
        </section>
    );
};

export default Hero;
