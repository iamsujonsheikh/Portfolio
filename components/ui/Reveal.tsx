"use client";

import { motion } from "motion/react";

interface RevealProps {
    children: React.ReactNode;
    className?: string;
    /** Seconds to wait before animating, for staggering siblings. */
    delay?: number;
}

// Fades and lifts its content in the first time it scrolls into view.
// Reduced-motion visitors get no movement (MotionConfig in the root layout).
const Reveal = ({ children, className, delay = 0 }: RevealProps) => {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
};

export default Reveal;
