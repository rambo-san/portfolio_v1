"use client";

import { useScroll, useTransform, motion } from "framer-motion";

const SECTIONS = [
    { label: "Home", start: 0, end: 0.15 },
    { label: "Voyage", start: 0.15, end: 0.55 },
    { label: "Experience", start: 0.55, end: 0.78 },
    { label: "Projects", start: 0.78, end: 0.93 },
    { label: "Contact", start: 0.93, end: 1 },
];

export function ProgressBar() {
    const { scrollYProgress } = useScroll();

    return (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3">
            {SECTIONS.map((section, i) => (
                <ProgressDot
                    key={i}
                    label={section.label}
                    start={section.start}
                    end={section.end}
                    scrollYProgress={scrollYProgress}
                />
            ))}
            <div className="absolute top-0 bottom-0 w-px bg-white/[0.06] -z-10" />
        </div>
    );
}

function ProgressDot({
    label,
    start,
    end,
    scrollYProgress,
}: {
    label: string;
    start: number;
    end: number;
    scrollYProgress: any;
}) {
    // Compute scale and opacity directly from scroll — avoids chaining useTransform
    const dotScale = useTransform(scrollYProgress, (v: number) =>
        v >= start && v <= end ? 1.6 : 1
    );
    const dotOpacity = useTransform(scrollYProgress, (v: number) =>
        v >= start && v <= end ? 1 : 0.2
    );
    const labelOpacity = useTransform(scrollYProgress, (v: number) =>
        v >= start && v <= end ? 1 : 0
    );

    return (
        <div className="relative flex items-center group">
            <motion.div
                style={{ scale: dotScale, opacity: dotOpacity }}
                className="w-2 h-2 rounded-full bg-cyan-400"
            />
            <motion.span
                style={{ opacity: labelOpacity }}
                className="absolute right-5 text-[10px] text-white/50 whitespace-nowrap font-mono tracking-wider"
            >
                {label}
            </motion.span>
        </div>
    );
}
