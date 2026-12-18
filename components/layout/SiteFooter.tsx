import Link from "next/link";
import { ArrowUp } from "lucide-react";
import SocialLinks from "@/components/common/SocialLinks";
import { sections } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";
import ByeTypeWriter from "./ByeTypeWriter";

const SiteFooter = () => {
    const year = new Date().getFullYear();

    return (
        <footer>
            <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
                <div className="grid gap-10 border-t border-white/15 pt-10 md:grid-cols-12">
                    <div className="space-y-3 md:col-span-5">
                        <p className="text-lg font-semibold text-white">{siteConfig.name}</p>
                        <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                            {siteConfig.jobTitle} at Neutralogy. Full-stack engineering, AI automation and production
                            deployment for real business problems.
                        </p>
                        <ByeTypeWriter />
                    </div>

                    <nav aria-label="Footer" className="md:col-span-4">
                        <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
                            {sections.map(({ id, label }) => (
                                <li key={id}>
                                    <Link href={`/#${id}`} className="text-slate-400 transition-colors hover:text-white">
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <SocialLinks className="md:col-span-3 md:justify-end" />
                </div>

                <div className="mt-14 flex flex-col-reverse items-start gap-4 border-t border-white/10 pt-6 font-mono text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {year} {siteConfig.name}
                    </p>
                    <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                        Back to top
                        <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default SiteFooter;
