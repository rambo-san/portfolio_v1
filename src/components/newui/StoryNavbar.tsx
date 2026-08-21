"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Home, User, Briefcase, Monitor, Mail } from "lucide-react";

/**
 * Minimalist StoryNavbar specifically for the storytelling experience.
 */
export function StoryNavbar() {
    const { scrollYProgress } = useScroll();

    // Subtle backdrop intensity based on scroll
    const opacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

    const navItems = [
        { icon: Home, href: "/", label: "Home" },
        { icon: User, href: "#about", label: "About" },
        { icon: Briefcase, href: "#experience", label: "Experience" },
        { icon: Monitor, href: "#projects", label: "Lab" },
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-full glass border border-white/5 flex items-center gap-8"
        >
            <Link href="/" className="text-white/60 hover:text-white transition-colors">
                <span className="font-bold tracking-widest text-xs uppercase">Rambo</span>
            </Link>

            <div className="h-4 w-px bg-white/10" />

            <div className="flex gap-6">
                {navItems.map((item, i) => (
                    <Link key={i} href={item.href} className="group relative">
                        <item.icon className="w-4 h-4 text-white/40 group-hover:text-blue-400 transition-colors" />
                        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            {item.label}
                        </span>
                    </Link>
                ))}
            </div>
        </motion.nav>
    );
}
