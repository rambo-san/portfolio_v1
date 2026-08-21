"use client";

import { useEffect, useState } from "react";
import dynamic from 'next/dynamic';
import { getSiteConfig, getProjects, getExperience } from "@/lib/firebase/siteConfig";
import { Loader2 } from "lucide-react";

// Dynamically import client-only components with SSR disabled
const Scene = dynamic(() => import("@/components/newui/Scene").then(mod => mod.Scene), { ssr: false });
const StoryLayer = dynamic(() => import("@/components/newui/StoryLayer").then(mod => mod.StoryLayer), { ssr: false });
const SmoothScroll = dynamic(() => import("@/components/newui/SmoothScroll").then(mod => mod.SmoothScroll), { ssr: false });

const StoryFooter = dynamic(() => import("@/components/newui/StoryFooter").then(mod => mod.StoryFooter), { ssr: false });
const StoryCursor = dynamic(() => import("@/components/newui/StoryCursor").then(mod => mod.StoryCursor), { ssr: false });

/**
 * Storytelling 3D UI Page
 */
export default function NewUIPage() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        async function fetchData() {
            try {
                const [config, projects, experience] = await Promise.all([
                    getSiteConfig(),
                    getProjects(),
                    getExperience(),
                ]);

                setData({
                    hero: config.hero,
                    about: config.about,
                    projects,
                    experienceEntries: experience,
                });
            } catch (error) {
                console.error("Error fetching storytelling data:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-[#020408]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
                    <span className="text-cyan-500/40 font-mono text-xs tracking-widest uppercase">Initializing</span>
                </div>
            </div>
        );
    }

    if (!data || !isMounted) return null;

    return (
        <SmoothScroll>
            <main className="relative min-h-[500vh] bg-[#020408] cursor-none">
                <StoryCursor />
                <Scene />
                <StoryLayer data={data} />
                <StoryFooter />
            </main>
        </SmoothScroll>
    );
}
