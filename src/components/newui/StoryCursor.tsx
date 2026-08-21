"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

/**
 * Custom cursor with a particle/trail effect that reacts to velocity.
 */
export function StoryCursor() {
    const [isPointer, setIsPointer] = useState(false);
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Smooth spring physics for the main cursor
    const springConfig = { damping: 25, stiffness: 200 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    // Trail dots with varying delays
    const trailCount = 6;
    const trails = Array.from({ length: trailCount }).map((_, i) => ({
        x: useSpring(mouseX, { damping: 20 + i * 2, stiffness: 150 - i * 15 }),
        y: useSpring(mouseY, { damping: 20 + i * 2, stiffness: 150 - i * 15 }),
    }));

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            // Check if hovering over interactive elements
            const target = e.target as HTMLElement;
            setIsPointer(
                window.getComputedStyle(target).cursor === "pointer" ||
                target.tagName === "A" ||
                target.tagName === "BUTTON"
            );
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999]">
            {/* Trail Particles */}
            {trails.map((pos, i) => (
                <motion.div
                    key={i}
                    style={{
                        x: pos.x,
                        y: pos.y,
                        translateX: "-50%",
                        translateY: "-50%",
                        scale: 1 - i * 0.15,
                        opacity: 0.4 - i * 0.05,
                    }}
                    className="absolute w-2 h-2 rounded-full bg-blue-500/30 blur-[2px]"
                />
            ))}

            {/* Main Interactive Cursor */}
            <motion.div
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    scale: isPointer ? 1.5 : 1,
                    backgroundColor: isPointer ? "rgba(59, 130, 246, 0.5)" : "rgba(255, 255, 255, 0.8)",
                    border: isPointer ? "1px solid rgba(59, 130, 246, 0.8)" : "1px solid rgba(255, 255, 255, 0.2)",
                }}
                className="absolute w-4 h-4 rounded-full mix-blend-difference blur-[1px]"
            />

            {/* Inner Point */}
            <motion.div
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                className="absolute w-1 h-1 rounded-full bg-blue-400"
            />
        </div>
    );
}
