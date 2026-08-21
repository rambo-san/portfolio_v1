"use client";

import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface ContentData {
    hero?: { name?: string; title?: string };
    about?: { bio?: string };
    projects?: any[];
    experienceEntries?: any[];
}

/**
 * Glassmorphic panel — container for floating content.
 */
function GlassPanel({
    children,
    className = "",
    delay = 0,
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
            className={`
                bg-white/[0.04] backdrop-blur-xl
                border border-white/[0.08] rounded-2xl
                shadow-[0_8px_32px_rgba(0,0,0,0.4)]
                ${className}
            `}
        >
            {children}
        </motion.div>
    );
}

/**
 * Section wrapper — controls visibility per scroll range.
 */
function ScrollSection({
    children,
    scrollYProgress,
    showRange,
    className = "",
}: {
    children: React.ReactNode;
    scrollYProgress: MotionValue<number>;
    showRange: [number, number];
    className?: string;
}) {
    const opacity = useTransform(
        scrollYProgress,
        [showRange[0] - 0.03, showRange[0], showRange[1] - 0.02, showRange[1]],
        [0, 1, 1, 0]
    );
    const translateY = useTransform(
        scrollYProgress,
        [showRange[0] - 0.03, showRange[0], showRange[1]],
        [30, 0, -10]
    );

    return (
        <motion.div
            style={{ opacity, y: translateY }}
            className={`fixed inset-0 z-10 flex items-center justify-center pointer-events-none ${className}`}
        >
            <div className="pointer-events-auto max-w-5xl w-full px-6">
                {children}
            </div>
        </motion.div>
    );
}

/**
 * Hero Section — Name + tagline at the start.
 */
function HeroSection({
    data,
    scrollYProgress,
}: {
    data: ContentData;
    scrollYProgress: MotionValue<number>;
}) {
    const scale = useTransform(scrollYProgress, [0, 0.12], [1, 0.9]);
    const blur = useTransform(scrollYProgress, [0.08, 0.15], [0, 8]);

    return (
        <ScrollSection scrollYProgress={scrollYProgress} showRange={[0, 0.15]}>
            <motion.div
                style={{ scale }}
                className="text-center"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="text-6xl md:text-8xl lg:text-9xl font-bold text-white/90 tracking-tight"
                    style={{ fontFamily: "'Archivo', sans-serif", filter: `blur(${blur.get()}px)` }}
                >
                    {data.hero?.name || "Portfolio"}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-4 text-lg md:text-xl text-cyan-400/70 tracking-[0.3em] uppercase font-light"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                    {data.hero?.title || "Creative Developer"}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="mt-16 flex flex-col items-center gap-2"
                >
                    <span className="text-white/20 text-xs tracking-[0.5em] uppercase font-mono">
                        Scroll to explore
                    </span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-px h-10 bg-gradient-to-b from-cyan-400/40 to-transparent"
                    />
                </motion.div>
            </motion.div>
        </ScrollSection>
    );
}

/**
 * Experience Section — between 55-75% scroll.
 */
function ExperienceSection({
    data,
    scrollYProgress,
}: {
    data: ContentData;
    scrollYProgress: MotionValue<number>;
}) {
    const entries = data.experienceEntries || [];

    return (
        <ScrollSection scrollYProgress={scrollYProgress} showRange={[0.55, 0.78]}>
            <div>
                <motion.h2
                    className="text-3xl md:text-5xl font-bold text-white/80 mb-8 tracking-tight"
                    style={{ fontFamily: "'Archivo', sans-serif" }}
                >
                    Experience
                </motion.h2>

                <div className="grid gap-4 md:grid-cols-2">
                    {entries.slice(0, 4).map((entry: any, i: number) => (
                        <GlassPanel key={i} delay={i * 0.12} className="p-5">
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400 shrink-0" />
                                <div>
                                    <h3 className="text-white/90 font-semibold text-base" style={{ fontFamily: "'Archivo', sans-serif" }}>
                                        {entry.role || entry.title}
                                    </h3>
                                    <p className="text-cyan-400/60 text-sm mt-0.5">
                                        {entry.company || entry.organization}
                                    </p>
                                    <p className="text-white/30 text-xs mt-1 font-mono">
                                        {entry.period || entry.date || entry.duration}
                                    </p>
                                    {entry.description && (
                                        <p className="text-white/40 text-sm mt-2 line-clamp-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                            {entry.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </GlassPanel>
                    ))}
                </div>
            </div>
        </ScrollSection>
    );
}

/**
 * Projects Section — between 75-92% scroll.
 */
function ProjectsSection({
    data,
    scrollYProgress,
}: {
    data: ContentData;
    scrollYProgress: MotionValue<number>;
}) {
    const projects = data.projects || [];

    return (
        <ScrollSection scrollYProgress={scrollYProgress} showRange={[0.78, 0.93]}>
            <div>
                <motion.h2
                    className="text-3xl md:text-5xl font-bold text-white/80 mb-8 tracking-tight"
                    style={{ fontFamily: "'Archivo', sans-serif" }}
                >
                    Projects
                </motion.h2>

                <div className="grid gap-4 md:grid-cols-3">
                    {projects.slice(0, 6).map((project: any, i: number) => (
                        <GlassPanel
                            key={i}
                            delay={i * 0.1}
                            className="p-5 group cursor-pointer hover:bg-white/[0.07] hover:border-cyan-400/20 transition-all duration-300"
                        >
                            <h3 className="text-white/90 font-semibold text-base group-hover:text-cyan-400 transition-colors" style={{ fontFamily: "'Archivo', sans-serif" }}>
                                {project.title || project.name}
                            </h3>
                            <p className="text-white/40 text-sm mt-2 line-clamp-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                {project.description}
                            </p>
                            {project.tech && (
                                <div className="flex flex-wrap gap-1.5 mt-3">
                                    {(Array.isArray(project.tech) ? project.tech : [project.tech]).slice(0, 3).map((tech: string, ti: number) => (
                                        <span key={ti} className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.06] text-white/40 border border-white/[0.06]">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </GlassPanel>
                    ))}
                </div>
            </div>
        </ScrollSection>
    );
}

/**
 * Contact Section — at the very end (93-100%).
 */
function ContactSection({
    scrollYProgress,
}: {
    scrollYProgress: MotionValue<number>;
}) {
    return (
        <ScrollSection scrollYProgress={scrollYProgress} showRange={[0.93, 1.02]}>
            <div className="text-center">
                <motion.h2
                    className="text-4xl md:text-6xl font-bold text-white/80 mb-4 tracking-tight"
                    style={{ fontFamily: "'Archivo', sans-serif" }}
                >
                    Let&apos;s Connect
                </motion.h2>
                <motion.p
                    className="text-white/40 text-lg mb-8"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                    Ready to build something extraordinary?
                </motion.p>

                <GlassPanel className="inline-flex items-center gap-3 px-8 py-4 cursor-pointer hover:bg-white/[0.08] hover:border-cyan-400/30 transition-all duration-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-cyan-400">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span className="text-white/70 text-sm tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        Get in Touch
                    </span>
                </GlassPanel>
            </div>
        </ScrollSection>
    );
}

/**
 * FloatingContent — orchestrates all content sections.
 * Content is positioned as HTML overlays that appear/disappear based on scroll.
 */
export function FloatingContent({ data }: { data: ContentData }) {
    const { scrollYProgress } = useScroll();

    return (
        <>
            <HeroSection data={data} scrollYProgress={scrollYProgress} />
            <ExperienceSection data={data} scrollYProgress={scrollYProgress} />
            <ProjectsSection data={data} scrollYProgress={scrollYProgress} />
            <ContactSection scrollYProgress={scrollYProgress} />
        </>
    );
}
