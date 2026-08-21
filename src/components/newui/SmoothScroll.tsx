"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode } from "react";

/**
 * SmoothScroll component using Lenis for fluid momentum scrolling.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
    return (
        <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
            {children}
        </ReactLenis>
    );
}
