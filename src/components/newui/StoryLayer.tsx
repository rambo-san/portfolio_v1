"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

interface ChapterData {
    title: string;
    subtitle: string;
    description: string;
}

/**
 * Single fixed terminal at bottom-right.
 * Content transitions based on scroll progress.
 */
export function StoryLayer({ data }: { data: any }) {
    const { scrollYProgress } = useScroll();
    const [activeIndex, setActiveIndex] = useState(0);
    const prevIndex = useRef(0);

    // Build chapters array from data
    const chapters: ChapterData[] = React.useMemo(() => {
        if (!data) return [];
        const arr: ChapterData[] = [];

        arr.push({
            title: data.hero?.title || "Welcome",
            subtitle: data.hero?.tagline || "Portfolio V1",
            description: data.hero?.subtitle || "Accessing core interface... Nodes confirmed.",
        });

        if (data.about) {
            arr.push({
                title: "Philosophy",
                subtitle: "Core Identity",
                description: data.about.description || "Building the future of interactive systems.",
            });
        }

        (data.experienceEntries || []).slice(0, 3).forEach((exp: any) => {
            arr.push({
                title: exp.company,
                subtitle: exp.role,
                description: exp.description,
            });
        });

        arr.push({
            title: "Transmission",
            subtitle: "End of Signal",
            description: "You have reached the boundary. Connection stable. Ready for external navigation.",
        });

        return arr;
    }, [data]);

    // Map scroll progress to active chapter index
    useEffect(() => {
        if (chapters.length === 0) return;
        return scrollYProgress.on("change", (v) => {
            const idx = Math.min(
                Math.floor(v * chapters.length),
                chapters.length - 1
            );
            if (idx !== prevIndex.current) {
                prevIndex.current = idx;
                setActiveIndex(idx);
            }
        });
    }, [scrollYProgress, chapters.length]);

    if (!data || chapters.length === 0) return null;

    const current = chapters[activeIndex];
    const progress = ((activeIndex + 1) / chapters.length) * 100;

    return (
        <div className="relative z-10 h-[500vh]">
            {/* Full-screen scroll area — invisible, just for height */}

            {/* Fixed Terminal — Bottom Right */}
            <div className="fixed bottom-6 right-6 z-50 w-[90vw] max-w-lg
                            md:bottom-8 md:right-8
                            lg:bottom-10 lg:right-10 lg:max-w-xl">

                <div className="bg-black/70 backdrop-blur-2xl border border-cyan-500/20 rounded-xl overflow-hidden shadow-[0_0_60px_rgba(6,182,212,0.08)] relative">
                    {/* CRT Scanline */}
                    <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[repeating-linear-gradient(0deg,transparent,transparent_1px,rgba(0,0,0,0.3)_1px,rgba(0,0,0,0.3)_2px)] z-50" />

                    {/* Terminal Header */}
                    <div className="bg-cyan-500/5 border-b border-cyan-500/15 px-4 py-2 flex items-center justify-between">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                        </div>
                        <span className="text-[9px] font-mono text-cyan-500/40 tracking-[0.15em] uppercase">
                            node_{activeIndex.toString().padStart(2, '0')} // {current.title.toLowerCase().replace(/\s+/g, '_')}.sh
                        </span>
                    </div>

                    {/* Terminal Body — Animated Content */}
                    <div className="p-5 md:p-6 lg:p-8 font-mono min-h-[220px] md:min-h-[260px] flex flex-col justify-between">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="space-y-4"
                            >
                                {/* Subtitle */}
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                                    <span className="text-cyan-400/80 text-xs tracking-[0.2em] uppercase">
                                        {current.subtitle}
                                    </span>
                                </div>

                                {/* Title */}
                                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                                    {current.title}
                                </h2>

                                {/* Divider */}
                                <div className="h-px bg-gradient-to-r from-cyan-500/30 via-cyan-500/10 to-transparent" />

                                {/* Description */}
                                <p className="text-sm md:text-base text-cyan-100/60 leading-relaxed">
                                    {current.description}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Progress Footer */}
                        <div className="mt-6 space-y-2">
                            <div className="flex justify-between items-center text-[10px] text-cyan-500/30 uppercase tracking-widest">
                                <span>Section {activeIndex + 1}/{chapters.length}</span>
                                <span>{progress.toFixed(0)}%</span>
                            </div>
                            <div className="h-px bg-cyan-500/10 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-cyan-500/40"
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
