"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { sections, type SectionId } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

// Highlights the nav section currently in the middle of the screen.
function useActiveSection(enabled: boolean) {
    const [active, setActive] = useState<SectionId | null>(null);

    useEffect(() => {
        if (!enabled) return;
        const navIds = new Set<string>(sections.map(({ id }) => id));
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    // Sections outside the nav (hero, overview, capabilities...) clear the highlight.
                    setActive(navIds.has(entry.target.id) ? (entry.target.id as SectionId) : null);
                }
            },
            { rootMargin: "-45% 0px -50% 0px" },
        );
        document.querySelectorAll("main section[id]").forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, [enabled]);

    return enabled ? active : null;
}

const SiteHeader = () => {
    const pathname = usePathname();
    const isHome = pathname === "/";
    const active = useActiveSection(isHome);

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();
    useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    return (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
            <div
                className={cn(
                    "pointer-events-auto relative mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 rounded-full border pr-2 pl-2 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300",
                    scrolled || menuOpen
                        ? "border-white/12 bg-ink/75 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.6)]"
                        : "border-white/8 bg-ink/40 shadow-none",
                )}
            >
                <Link href="/" className="flex items-center gap-2.5 rounded-full py-1 pr-3 pl-1" onClick={() => setMenuOpen(false)}>
                    <span className="relative shrink-0">
                        <Image
                            src={profile.portrait}
                            alt=""
                            width={80}
                            height={80}
                            preload
                            className="h-10 w-10 rounded-full object-cover ring-2 ring-emerald-400/60 ring-offset-2 ring-offset-ink"
                        />
                        <span aria-hidden="true" className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-ink" />
                    </span>
                    <span className="leading-tight">
                        <span className="block text-sm font-semibold text-white">{siteConfig.name}</span>
                        <span className="hidden font-mono text-[10px] text-slate-400 min-[400px]:block">{siteConfig.jobTitle}</span>
                    </span>
                </Link>

                <nav aria-label="Main" className="hidden lg:block">
                    <ul className="flex items-center gap-0.5">
                        {sections.map(({ id, label }) => {
                            const isActive = active === id;
                            return (
                                <li key={id} className="relative">
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active"
                                            aria-hidden="true"
                                            className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/10"
                                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                        />
                                    )}
                                    <Link
                                        href={`/#${id}`}
                                        aria-current={isActive ? "true" : undefined}
                                        className={cn(
                                            "relative block rounded-full px-3.5 py-2 text-sm transition-colors duration-200",
                                            isActive ? "text-white" : "text-slate-400 hover:text-white",
                                        )}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="flex items-center gap-1.5">
                    <Link
                        href="/#contact"
                        className="hidden items-center gap-1.5 rounded-full bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-emerald-300 sm:inline-flex"
                    >
                        Start a project
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 text-slate-200 transition-colors hover:bg-white/10 lg:hidden"
                    >
                        {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <motion.nav
                        id="mobile-menu"
                        aria-label="Mobile"
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="pointer-events-auto mx-auto mt-2 max-w-5xl origin-top overflow-hidden rounded-3xl border border-white/12 bg-ink/85 p-2 shadow-[0_20px_50px_-15px_rgb(0_0_0/0.7)] backdrop-blur-xl backdrop-saturate-150 lg:hidden"
                    >
                        <ul>
                            {sections.map(({ id, label }, index) => (
                                <li key={id}>
                                    <Link
                                        href={`/#${id}`}
                                        onClick={() => setMenuOpen(false)}
                                        className={cn(
                                            "flex items-center justify-between rounded-2xl px-4 py-3 text-base transition-colors",
                                            active === id ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white",
                                        )}
                                    >
                                        {label}
                                        <span className="font-mono text-xs text-slate-500">0{index + 1}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link
                            href="/#contact"
                            onClick={() => setMenuOpen(false)}
                            className="mt-2 flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-ink sm:hidden"
                        >
                            Start a project
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default SiteHeader;
