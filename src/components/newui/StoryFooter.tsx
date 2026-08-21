"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, ExternalLink } from "lucide-react";

/**
 * Minimalist StoryFooter (Status Bar) for the storytelling experience.
 */
export function StoryFooter() {
    return (
        <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed bottom-8 left-0 right-0 z-50 px-12 flex justify-between items-center pointer-events-none"
        >
            {/* Left Status */}
            <div className="flex items-center gap-4 text-[10px] font-mono text-white/20 uppercase tracking-[0.3em] pointer-events-auto">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                <span>Interface v1.0.4 // Active State</span>
            </div>

            {/* Right Links */}
            <div className="flex gap-6 pointer-events-auto">
                {[Github, Twitter, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="text-white/20 hover:text-blue-400 transition-all duration-300 transform hover:scale-110">
                        <Icon className="w-4 h-4" />
                    </a>
                ))}
            </div>
        </motion.footer>
    );
}
