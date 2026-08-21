"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Dense starfield with color variation and scroll-driven Z movement.
 */
export function Particles({ scrollProgress }: { scrollProgress: any }) {
    const count = 6000;
    const meshRef = useRef<THREE.Points>(null);

    const [positions, initialPositions, colors, sizes] = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const init = new Float32Array(count * 3);
        const cols = new Float32Array(count * 3);
        const sz = new Float32Array(count);
        const palette = ["#ffffff", "#67e8f9", "#a78bfa", "#fde68a", "#fca5a5"];

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 120;
            const y = (Math.random() - 0.5) * 120;
            const z = (Math.random() - 0.5) * 120;
            pos.set([x, y, z], i * 3);
            init.set([x, y, z], i * 3);

            const color = new THREE.Color(palette[Math.floor(Math.random() * palette.length)]);
            cols.set([color.r, color.g, color.b], i * 3);
            sz[i] = Math.random() * 0.15 + 0.03;
        }
        return [pos, init, cols, sz];
    }, []);

    useFrame((state) => {
        if (!meshRef.current) return;
        const time = state.clock.getElapsedTime();
        const points = meshRef.current.geometry.attributes.position.array as Float32Array;
        const scrollVal = scrollProgress?.get() || 0;
        const speed = 30;

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            const drift = Math.sin(time * 0.15 + initialPositions[i3]) * 1.5;
            points[i3 + 2] = ((initialPositions[i3 + 2] + scrollVal * speed + drift + 60) % 120) - 60;
        }

        meshRef.current.geometry.attributes.position.needsUpdate = true;
        meshRef.current.rotation.y = Math.sin(time * 0.08) * 0.08;
        meshRef.current.rotation.x = Math.cos(time * 0.06) * 0.05;
    });

    return (
        <group>
            <points ref={meshRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={positions.length / 3}
                        array={positions}
                        itemSize={3}
                        args={[positions, 3]}
                    />
                    <bufferAttribute
                        attach="attributes-color"
                        count={colors.length / 3}
                        array={colors}
                        itemSize={3}
                        args={[colors, 3]}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.1}
                    vertexColors
                    transparent
                    opacity={0.7}
                    sizeAttenuation
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </points>

            <WarpStreaks scrollProgress={scrollProgress} />
        </group>
    );
}

/**
 * Decorative warp streak lines that intensify with scroll.
 */
function WarpStreaks({ scrollProgress }: { scrollProgress: any }) {
    const count = 60;
    const linesRef = useRef<THREE.LineSegments>(null!);

    const [positions, colors] = useMemo(() => {
        const pos = new Float32Array(count * 6);
        const cols = new Float32Array(count * 6);
        const streakColors = ["#22d3ee", "#818cf8", "#38bdf8"];

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 50;
            const y = (Math.random() - 0.5) * 50;
            const z = (Math.random() - 0.5) * 80;
            const len = Math.random() * 6 + 2;
            pos.set([x, y, z, x, y, z - len], i * 6);

            const c = new THREE.Color(streakColors[Math.floor(Math.random() * streakColors.length)]);
            cols.set([c.r, c.g, c.b, 0, 0, 0], i * 6);
        }
        return [pos, cols];
    }, []);

    useFrame((state) => {
        const vel = scrollProgress.get();
        if (linesRef.current) {
            linesRef.current.scale.z = 1 + vel * 25;
            linesRef.current.position.z = (state.clock.getElapsedTime() * 12) % 60;
            if (linesRef.current.material) {
                (linesRef.current.material as THREE.LineBasicMaterial).opacity = Math.min(vel * 2.5, 0.5);
            }
        }
    });

    return (
        <lineSegments ref={linesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length / 3}
                    array={positions}
                    itemSize={3}
                    args={[positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={colors.length / 3}
                    array={colors}
                    itemSize={3}
                    args={[colors, 3]}
                />
            </bufferGeometry>
            <lineBasicMaterial vertexColors transparent opacity={0.15} blending={THREE.AdditiveBlending} />
        </lineSegments>
    );
}
