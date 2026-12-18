"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";

const CopyEmailButton = ({ email }: { email: string }) => {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return;
        const timer = setTimeout(() => setCopied(false), 2000);
        return () => clearTimeout(timer);
    }, [copied]);

    return (
        <button
            type="button"
            onClick={async () => {
                try {
                    await navigator.clipboard.writeText(email);
                    setCopied(true);
                } catch {
                    window.location.href = `mailto:${email}`;
                }
            }}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-white/12 px-3 font-mono text-xs text-white transition-colors hover:border-white/40"
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={copied ? "check" : "copy"}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.15 }}
                >
                    {copied ? <Check aria-hidden="true" className="h-4 w-4 text-emerald-400" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
                </motion.span>
            </AnimatePresence>
            {copied ? "Copied" : "Copy"}
            <span role="status" className="sr-only">
                {copied ? "Email copied to clipboard" : ""}
            </span>
        </button>
    );
};

export default CopyEmailButton;
