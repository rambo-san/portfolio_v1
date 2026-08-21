"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera as DreiCamera } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useScroll, useTransform } from "framer-motion";
import * as THREE from "three";

import { NebulaSphere } from "./NebulaSphere";

/**
 * Camera — always INSIDE the nebula sphere.
 * Scroll controls where you look, not where you are.
 * The nebula is the environment wrapping everything.
 *
 * 0-20%:   Look straight ahead (hero content)
 * 20-55%:  Slowly pan/rotate to new direction
 * 55-80%:  Look at experience section direction
 * 80-100%: Drift deeper, settle for contact
 */
function InsideCamera({ scrollYProgress }: { scrollYProgress: any }) {
    const camRef = useRef<THREE.PerspectiveCamera>(null!);

    // Vertical descent through the nebula — top to bottom (wider range = faster feel)
    const camY = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [6, 3, 0, -3, -6]);
    const camZ = useTransform(scrollYProgress, [0, 0.5, 1], [0, -1, -2]);
    // Look slightly downward as we descend
    const rotX = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [-0.08, -0.03, 0.03, 0.08]);

    // Smooth lerp target
    const current = useRef({ y: 6, z: 0, rx: -0.08 });

    useFrame(() => {
        if (!camRef.current) return;
        // Faster lerp for more responsive movement
        current.current.y += (camY.get() - current.current.y) * 0.08;
        current.current.z += (camZ.get() - current.current.z) * 0.08;
        current.current.rx += (rotX.get() - current.current.rx) * 0.08;

        camRef.current.position.y = current.current.y;
        camRef.current.position.z = current.current.z;
        camRef.current.rotation.x = current.current.rx;
        camRef.current.updateProjectionMatrix();
    });

    return <DreiCamera ref={camRef} makeDefault position={[0, 3, 0]} fov={60} />;
}


/**
 * Starfield particles — visible inside the nebula.
 */
function Stars() {
    const starsRef = useRef<THREE.Points>(null);
    const count = 3000;

    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 80;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 80;
    }

    useFrame((state) => {
        if (starsRef.current) {
            starsRef.current.rotation.y = state.clock.getElapsedTime() * 0.002;
        }
    });

    return (
        <points ref={starsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial size={0.06} color="#ffffff" transparent opacity={0.5} sizeAttenuation />
        </points>
    );
}

/**
 * Post-processing — bloom, vignette, subtle chromatic aberration.
 */
function PostFX() {
    return (
        <EffectComposer>
            <Bloom
                intensity={0.8}
                luminanceThreshold={0.15}
                luminanceSmoothing={0.9}
                radius={0.85}
            />
            <ChromaticAberration
                blendFunction={BlendFunction.NORMAL}
                offset={new THREE.Vector2(0.0006, 0.0006)}
                radialModulation={true}
                modulationOffset={0.5}
            />
            <Vignette
                offset={0.2}
                darkness={0.7}
                blendFunction={BlendFunction.NORMAL}
            />
        </EffectComposer>
    );
}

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
                    toneMappingExposure: 1.0,
                }}
                dpr={[1, 1.5]}
            >
                <InsideCamera scrollYProgress={scrollYProgress} />

                <Suspense fallback={null}>
                    <color attach="background" args={["#020408"]} />

                    {/* Ambient light for the nebula interior */}
                    <ambientLight intensity={0.15} />
                    {/* Key lights from within the nebula */}
                    <pointLight position={[5, 3, 5]} intensity={1.5} color="#22d3ee" distance={30} decay={2} />
                    <pointLight position={[-6, 2, -4]} intensity={1.2} color="#a78bfa" distance={30} decay={2} />
                    <pointLight position={[0, -4, 3]} intensity={0.8} color="#06b6d4" distance={20} decay={2} />

                    <Stars />
                    <NebulaSphere scrollYProgress={scrollYProgress} />

                    <PostFX />
                </Suspense>
            </Canvas>
        </div>
    );
}
