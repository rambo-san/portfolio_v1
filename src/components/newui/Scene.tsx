"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, PerspectiveCamera as DreiCamera } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import dynamic from 'next/dynamic';
import { useScroll, useTransform } from "framer-motion";
import * as THREE from "three";

const Particles = dynamic(() => import("./Particles").then(mod => mod.Particles), { ssr: false });
const InteractiveMesh = dynamic(() => import("./InteractiveMesh").then(mod => mod.InteractiveMesh), {
    ssr: false,
    loading: () => null
});

/**
 * Cinematic camera that flies THROUGH the portal.
 *
 * Scroll 0.0: Frame the portal nicely (z=9, y=1.5)
 * Scroll 0.0-0.4: Approaching the portal
 * Scroll 0.4-0.6: Pushing THROUGH (z crosses 0)
 * Scroll 0.6-1.0: Other side, revealing Jeffrey in the distance
 */
function WarpCamera({ scrollYProgress }: { scrollYProgress: any }) {
    const camRef = useRef<THREE.PerspectiveCamera>(null!);

    const camZ = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [9, 5, 0.5, -4, -8]);
    const camY = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [1.5, 1, 0.3, 0]);
    const fovValue = useTransform(scrollYProgress, [0, 0.3, 0.55, 0.8, 1], [48, 55, 80, 60, 55]);

    useFrame(() => {
        if (camRef.current) {
            camRef.current.fov = fovValue.get();
            camRef.current.position.z = camZ.get();
            camRef.current.position.y = camY.get();
            camRef.current.updateProjectionMatrix();
        }
    });

    return <DreiCamera ref={camRef} makeDefault position={[0, 1.5, 9]} />;
}


/**
 * Main 3D Scene — cinematic portal fly-through with post-processing.
 */
export function Scene() {
    const { scrollYProgress } = useScroll();

    return (
        <div className="fixed inset-0 z-0 bg-[#020408]">
            <Canvas
                shadows
                gl={{
                    antialias: true,
                    alpha: false,
                    powerPreference: "high-performance",
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.2,
                }}
                dpr={[1, 1.5]}
            >
                <WarpCamera scrollYProgress={scrollYProgress} />

                <Suspense fallback={null}>
                    <color attach="background" args={['#020408']} />
                    <fog attach="fog" args={['#020408', 15, 55]} />

                    {/* Cinematic lighting */}
                    <ambientLight intensity={0.12} />
                    {/* Key light from front-right */}
                    <directionalLight position={[8, 6, 5]} intensity={2} color="#22d3ee" />
                    {/* Fill from left — violet */}
                    <pointLight position={[-10, 3, 4]} intensity={2.5} color="#a78bfa" distance={40} decay={2} />
                    {/* Strong backlight behind portal — makes it glow from behind */}
                    <pointLight position={[0, 3, -8]} intensity={6} color="#06b6d4" distance={30} decay={2} />
                    {/* Overhead drama */}
                    <spotLight position={[0, 18, 0]} angle={0.5} penumbra={1} intensity={2} color="#e0f2fe" />
                    {/* Warm under-fill */}
                    <pointLight position={[0, -8, 0]} intensity={0.8} color="#fbbf24" distance={20} decay={2} />
                    {/* Light on the "other side" for Jeffrey */}
                    <pointLight position={[0, 2, -18]} intensity={4} color="#22d3ee" distance={25} decay={2} />

                    <Particles scrollProgress={scrollYProgress} />
                    <InteractiveMesh scrollYProgress={scrollYProgress} />

                    <Environment preset="night" />

                    {/* Post-processing */}
                    <EffectComposer>
                        <Bloom
                            intensity={0.9}
                            luminanceThreshold={0.15}
                            luminanceSmoothing={0.9}
                            radius={0.85}
                        />
                        <ChromaticAberration
                            blendFunction={BlendFunction.NORMAL}
                            offset={new THREE.Vector2(0.001, 0.001)}
                            radialModulation={true}
                            modulationOffset={0.5}
                        />
                        <Vignette
                            offset={0.25}
                            darkness={0.8}
                            blendFunction={BlendFunction.NORMAL}
                        />
                    </EffectComposer>
                </Suspense>
            </Canvas>
        </div>
    );
}
