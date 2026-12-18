"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// Cycles through phrases with a soft blur/slide. Screen readers get the full list once.
const TextRotator = ({ words, interval = 2600, className }: { words: string[]; interval?: number; className?: string }) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
        return () => clearInterval(timer);
    }, [words.length, interval]);

    return (
        <span className="relative inline-grid align-bottom">
            <span className="sr-only">{words.join(", ")}</span>
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={words[index]}
                    aria-hidden="true"
                    initial={{ y: "60%", opacity: 0, filter: "blur(8px)" }}
                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "-60%", opacity: 0, filter: "blur(8px)" }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={className}
                >
                    {words[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
};

export default TextRotator;
