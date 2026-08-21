"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { getSiteConfig, getProjects, getExperience } from "@/lib/firebase/siteConfig";

const Scene = dynamic(() => import("@/components/newuiv2/Scene").then((m) => m.Scene), { ssr: false });
const FloatingContent = dynamic(() => import("@/components/newuiv2/FloatingContent").then((m) => m.FloatingContent), { ssr: false });
const ProgressBar = dynamic(() => import("@/components/newuiv2/ProgressBar").then((m) => m.ProgressBar), { ssr: false });

export default function NewUIv2Page() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
                console.error("Error fetching data:", error);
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
                    <span className="text-cyan-500/40 font-mono text-xs tracking-widest uppercase">
                        Initializing Universe
                    </span>
                </div>
            </div>
        );
    }

    if (!data) return null;

    return (
        <main className="relative min-h-[600vh] bg-[#020408]">
            <Scene />
            <FloatingContent data={data} />
            <ProgressBar />
        </main>
    );
}
