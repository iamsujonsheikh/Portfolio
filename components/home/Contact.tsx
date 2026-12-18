import { ArrowUpRight, Building2, Mail, MapPin, Rocket, Users } from "lucide-react";
import { socialIcons } from "@/components/common/SocialLinks";
import { WhatsappIcon } from "@/components/icons/BrandIcons";
import { buttonStyles } from "@/components/ui/button";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionHeader";
import { contact, socialLinks } from "@/data/Socials";
import CopyEmailButton from "./CopyEmailButton";

const audiences = [
    { icon: Building2, color: "text-cyan-400", who: "Businesses", what: "Automate repetitive work and connect the tools you already use." },
    { icon: Rocket, color: "text-orange-400", who: "Founders", what: "Go from idea to a deployed, production-ready product." },
    { icon: Users, color: "text-violet-400", who: "Engineering teams", what: "Add an engineer who works close to your customers and ships." },
];

const mailto = `mailto:${contact.email}`;
const whatsappUrl = `https://wa.me/${contact.whatsappNumber}`;

// Contact & collaboration.
const Contact = () => {
    return (
        <Section id="contact" aria-labelledby="contact-title">
            <Reveal>
                <SectionLabel>Contact & collaboration</SectionLabel>
                <h2
                    id="contact-title"
                    className="mt-10 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-tight text-balance text-white sm:text-7xl"
                >
                    Have a problem worth solving? <span className="text-emerald-400">Let&apos;s build it.</span>
                </h2>
            </Reveal>

            <Reveal delay={0.08}>
                <ul className="mt-14 grid border-t border-white/10 sm:grid-cols-3">
                    {audiences.map(({ icon: Icon, color, who, what }) => (
                        <li key={who} className="border-b border-white/[0.06] py-6 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0">
                            <Icon aria-hidden="true" className={`h-5 w-5 ${color}`} />
                            <p className="mt-3 font-semibold text-white">{who}</p>
                            <p className="mt-1 text-slate-400">{what}</p>
                        </li>
                    ))}
                </ul>
            </Reveal>

            {/* Contact methods */}
            <Reveal delay={0.12} className="mt-14 border-t border-white/15">
                <div className="grid items-center gap-4 border-b border-white/10 py-6 sm:grid-cols-12">
                    <p className="font-mono text-xs text-slate-500 uppercase sm:col-span-3">Email · recommended</p>
                    <a
                        href={mailto}
                        className="text-2xl font-semibold tracking-tight break-all text-white underline decoration-white/20 underline-offset-[6px] hover:decoration-emerald-400 sm:col-span-6 sm:text-3xl"
                    >
                        {contact.email}
                    </a>
                    <div className="flex gap-2 sm:col-span-3 sm:justify-end">
                        <CopyEmailButton email={contact.email} />
                        <a href={mailto} className={buttonStyles("primary", "md")}>
                            <Mail aria-hidden="true" className="h-4 w-4" />
                            Write
                        </a>
                    </div>
                </div>

                <div className="grid items-center gap-4 border-b border-white/10 py-6 sm:grid-cols-12">
                    <p className="font-mono text-xs text-slate-500 uppercase sm:col-span-3">WhatsApp · most preferred</p>
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-2xl font-semibold tracking-tight text-white hover:text-emerald-400 sm:col-span-6 sm:text-3xl"
                    >
                        <WhatsappIcon className="h-6 w-6 text-emerald-400" />
                        {contact.phoneDisplay}
                    </a>
                    <div className="sm:col-span-3 sm:text-right">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonStyles("outline", "md")}
                        >
                            Open chat
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </a>
                    </div>
                </div>

                <div className="grid items-center gap-4 py-6 sm:grid-cols-12">
                    <p className="font-mono text-xs text-slate-500 uppercase sm:col-span-3">Elsewhere</p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-3 sm:col-span-6">
                        {socialLinks.map(({ id, name, href }) => {
                            const Icon = socialIcons[id];
                            return (
                                <li key={id}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
                                    >
                                        <Icon className="h-4 w-4" />
                                        {name}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                    <p className="inline-flex items-center gap-2 text-sm text-slate-400 sm:col-span-3 sm:justify-end">
                        <MapPin aria-hidden="true" className="h-4 w-4" />
                        {contact.location}, Bangladesh
                    </p>
                </div>
            </Reveal>
        </Section>
    );
};

export default Contact;
