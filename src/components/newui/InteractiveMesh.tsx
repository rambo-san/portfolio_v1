"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useTransform, MotionValue } from "framer-motion";
import * as THREE from "three";
import { MeshoptDecoder } from "meshoptimizer";

/**
 * Auto-scales and centers a GLTF scene to a target size.
 */
function useAutoScale(scene: THREE.Object3D, targetSize: number): THREE.Group {
    return useMemo(() => {
        const group = new THREE.Group();
        const clone = scene.clone(true);

        // Deep-clone materials so textures are preserved
        clone.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                if (Array.isArray(child.material)) {
                    child.material = child.material.map((m) => m.clone());
                } else if (child.material) {
                    child.material = child.material.clone();
                }
            }
        });

        const box = new THREE.Box3().setFromObject(clone);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = maxDim > 0 ? targetSize / maxDim : 1;
        clone.scale.multiplyScalar(scale);
        const center = box.getCenter(new THREE.Vector3());
        clone.position.sub(center.multiplyScalar(scale));
        group.add(clone);
        return group;
    }, [scene, targetSize]);
}

/*──────────────────────────────────────────────────────────────
 * Fresnel Silhouette Shader — makes Jeffrey a dark entity
 * with glowing cyan rim edges. Pure Three.js ShaderMaterial.
 *────────────────────────────────────────────────────────────*/
const silhouetteVertexShader = /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying vec2 vUv;
    uniform float uTime;

    void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);

        // Subtle procedural sway — eerie breathing motion
        vec3 pos = position;
        float sway = sin(uTime * 0.8 + pos.y * 0.5) * 0.02;
        float breathe = sin(uTime * 1.2) * 0.008 * pos.y;
        pos.x += sway;
        pos.z += sway * 0.5;
        pos.y += breathe;

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
    }
`;

const silhouetteFragmentShader = /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying vec2 vUv;
    uniform float uTime;
    uniform float uOpacity;

    void main() {
        // Fresnel rim — glows where surface faces away from camera
        float fresnel = 1.0 - abs(dot(vNormal, vViewDir));
        fresnel = pow(fresnel, 3.0);

        // Cyan-teal rim glow
        vec3 rimColor = vec3(0.024, 0.831, 0.882); // #06D4E1
        // Subtle warm secondary rim
        vec3 warmRim = vec3(0.475, 0.333, 0.871);  // purple accent
        float warmFresnel = pow(fresnel, 5.0);

        // Body is near-black, edges glow
        vec3 bodyColor = vec3(0.01, 0.02, 0.03);

        // Pulsing glow
        float pulse = 0.7 + 0.3 * sin(uTime * 1.5);
        float intensity = fresnel * pulse;

        vec3 color = bodyColor + rimColor * intensity * 1.2 + warmRim * warmFresnel * 0.4;

        // Subtle eye-like glow spots (two dots in upper-face area)
        float eyeGlow = 0.0;
        float eyeY = smoothstep(0.58, 0.62, vUv.y) * smoothstep(0.66, 0.62, vUv.y);
        float eyeL = smoothstep(0.42, 0.45, vUv.x) * smoothstep(0.48, 0.45, vUv.x);
        float eyeR = smoothstep(0.52, 0.55, vUv.x) * smoothstep(0.58, 0.55, vUv.x);
        eyeGlow = (eyeL + eyeR) * eyeY * 2.0 * pulse;
        color += vec3(0.0, 0.9, 1.0) * eyeGlow;

        gl_FragColor = vec4(color, uOpacity);
    }
`;

/**
 * Creates the silhouette ShaderMaterial for the entity.
 */
function useSilhouetteMaterial() {
    return useMemo(() => {
        return new THREE.ShaderMaterial({
            vertexShader: silhouetteVertexShader,
            fragmentShader: silhouetteFragmentShader,
            uniforms: {
                uTime: { value: 0 },
                uOpacity: { value: 0 },
            },
            transparent: true,
            side: THREE.DoubleSide,
            depthWrite: true,
        });
    }, []);
}

/**
 * Portal Gate — STATIONARY at z=0. Camera starts in front, flies through.
 */
function PortalGate({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const groupRef = useRef<THREE.Group>(null);
    const { scene } = useGLTF("/models/portal_gate_sci-fi_compressed.glb", true, true, (loader) => {
        loader.setMeshoptDecoder(MeshoptDecoder);
    });
    const model = useAutoScale(scene, 12);

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.getElapsedTime();
        groupRef.current.position.y = Math.sin(t * 0.2) * 0.08;
    });

    return (
        <group ref={groupRef} position={[0, 0, 0]}>
            <primitive object={model} />
        </group>
    );
}

/*──────────────────────────────────────────────────────────────
 * Shared position store — ships write their positions here,
 * laser bolts and sparks read from here. Ensures perfect sync.
 *────────────────────────────────────────────────────────────*/
const shipPositions = {
    chaser: new THREE.Vector3(),
    target: new THREE.Vector3(),
};

/**
 * Voidwalker (CHASER) — pursues the Star Fighter through the portal.
 * Fires laser bolts at the target.
 */
function ChaserShip({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const groupRef = useRef<THREE.Group>(null);
    const { scene } = useGLTF("/models/voidwalker_v1_-_early_version_shuttle_craft.glb");
    const model = useAutoScale(scene, 3);

    // Chaser is further behind (more negative Z = further from camera)
    const posZ = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.5, 0.6], [-30, -18, -6, 4, 24]);

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.getElapsedTime();
        const scroll = scrollYProgress.get();
        const z = posZ.get();

        const orbitSpeed = 0.6;
        const chaseOffset = 1.2;
        const x = Math.sin(t * orbitSpeed - chaseOffset) * 1.2 + 0.8;
        const y = Math.cos(t * orbitSpeed - chaseOffset) * 0.4 + 0.3;

        groupRef.current.position.set(x, y, z);
        groupRef.current.rotation.z = -Math.cos(t * orbitSpeed - chaseOffset) * 0.3;
        groupRef.current.rotation.y = Math.PI; // face forward (toward the target)
        groupRef.current.rotation.x = Math.sin(t * orbitSpeed - chaseOffset) * 0.1;
        groupRef.current.visible = scroll < 0.65;

        // Write to shared store so bolts/sparks can read
        shipPositions.chaser.set(x, y, z);
    });

    return (
        <group ref={groupRef}>
            <primitive object={model} />
        </group>
    );
}

/**
 * Star Fighter (TARGET) — being chased, flies AHEAD.
 */
function TargetShip({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const groupRef = useRef<THREE.Group>(null);
    const { scene } = useGLTF("/models/second_hand_star_fighter.glb");
    const model = useAutoScale(scene, 2.5);

    // Target is further ahead (closer to camera = higher Z)
    const posZ = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.5, 0.6], [-24, -12, 0, 10, 30]);

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.getElapsedTime();
        const scroll = scrollYProgress.get();
        const z = posZ.get();

        const orbitSpeed = 0.6;
        const x = Math.sin(t * orbitSpeed) * 1.4 - 0.5;
        const y = Math.cos(t * orbitSpeed) * 0.5 + 0.5;

        groupRef.current.position.set(x, y, z);
        groupRef.current.rotation.z = Math.cos(t * orbitSpeed) * 0.35;
        groupRef.current.rotation.y = 0; // face toward camera
        groupRef.current.rotation.x = -Math.sin(t * orbitSpeed) * 0.15;
        groupRef.current.visible = scroll < 0.65;

        // Write to shared store
        shipPositions.target.set(x, y, z);
    });

    return (
        <group ref={groupRef}>
            <primitive object={model} />
        </group>
    );
}

/**
 * Laser bolts — fired from Chaser toward Target.
 * Reads actual 3D positions from shared store.
 */
function LaserBolts({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const groupRef = useRef<THREE.Group>(null);
    const boltCount = 8;

    const bolts = useMemo(() => {
        return Array.from({ length: boltCount }, (_, i) => ({
            phase: (i / boltCount) * Math.PI * 2,
            speed: 2 + Math.random() * 1.5,
            offset: new THREE.Vector3(
                (Math.random() - 0.5) * 0.1,
                (Math.random() - 0.5) * 0.08,
                0
            ),
        }));
    }, []);

    const tempLookAt = useMemo(() => new THREE.Vector3(), []);

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.getElapsedTime();
        const scroll = scrollYProgress.get();

        groupRef.current.visible = scroll > 0.03 && scroll < 0.55;
        if (!groupRef.current.visible) return;

        const chaser = shipPositions.chaser;
        const target = shipPositions.target;

        groupRef.current.children.forEach((bolt, i) => {
            const b = bolts[i];
            const cycle = ((t * b.speed + b.phase) % 2) / 2; // 0→1

            // Interpolate from chaser to target in full 3D
            bolt.position.lerpVectors(chaser, target, cycle);
            bolt.position.x += b.offset.x;
            bolt.position.y += b.offset.y;

            // Orient bolt toward target
            tempLookAt.copy(target);
            bolt.lookAt(tempLookAt);

            // Scale in at spawn, fade out at end
            const mesh = bolt as THREE.Mesh;
            if (mesh.material instanceof THREE.MeshBasicMaterial) {
                mesh.material.opacity = cycle < 0.85 ? 1 : 1 - (cycle - 0.85) * 6.67;
            }
            bolt.scale.setScalar(cycle < 0.06 ? cycle * 16 : 1);
        });
    });

    return (
        <group ref={groupRef}>
            {bolts.map((_, i) => (
                <mesh key={i}>
                    <boxGeometry args={[0.03, 0.03, 0.35]} />
                    <meshBasicMaterial color="#ff3300" transparent opacity={1} toneMapped={false} />
                </mesh>
            ))}
        </group>
    );
}

/**
 * Hit Sparks — explosion particles at target ship position.
 */
function HitSparks({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const groupRef = useRef<THREE.Group>(null);
    const sparkCount = 12;

    const sparks = useMemo(() => {
        return Array.from({ length: sparkCount }, () => ({
            dir: new THREE.Vector3(
                (Math.random() - 0.5) * 2,
                (Math.random() - 0.5) * 2,
                (Math.random() - 0.5) * 1.5
            ).normalize(),
            speed: 0.5 + Math.random() * 1.5,
        }));
    }, []);

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.getElapsedTime();
        const scroll = scrollYProgress.get();

        groupRef.current.visible = scroll > 0.03 && scroll < 0.55;
        if (!groupRef.current.visible) return;

        const target = shipPositions.target;
        const burstCycle = (t % 1.5) / 1.5;

        groupRef.current.children.forEach((spark, i) => {
            const s = sparks[i];
            const expand = burstCycle * s.speed;

            spark.position.set(
                target.x + s.dir.x * expand * 0.4,
                target.y + s.dir.y * expand * 0.4,
                target.z + s.dir.z * expand * 0.2
            );

            const fade = Math.max(0, 1 - burstCycle * 1.5);
            spark.scale.setScalar(fade * 0.8);

            const mesh = spark as THREE.Mesh;
            if (mesh.material instanceof THREE.MeshBasicMaterial) {
                mesh.material.opacity = fade;
            }
        });
    });

    return (
        <group ref={groupRef}>
            {sparks.map((_, i) => (
                <mesh key={i}>
                    <sphereGeometry args={[0.04, 4, 4]} />
                    <meshBasicMaterial color="#ffaa00" transparent opacity={1} toneMapped={false} />
                </mesh>
            ))}
        </group>
    );
}

/**
 * Black Hole — the final destination beyond the portal.
 * No per-frame opacity manipulation to preserve original textures.
 */
function BlackHole({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const groupRef = useRef<THREE.Group>(null);
    const { scene } = useGLTF("/models/black_hole.glb");
    const model = useAutoScale(scene, 14);

    const posZ = useTransform(scrollYProgress, [0.5, 0.7, 0.85, 1], [-18, -8, -4, -2]);
    const mouseCurrent = useRef({ x: 0, y: 0 });

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.getElapsedTime();
        const scroll = scrollYProgress.get();

        mouseCurrent.current.x += (state.pointer.x - mouseCurrent.current.x) * 0.05;
        mouseCurrent.current.y += (state.pointer.y - mouseCurrent.current.y) * 0.05;

        groupRef.current.position.z = posZ.get();
        groupRef.current.position.y = Math.sin(t * 0.2) * 0.1;
        groupRef.current.position.x = Math.sin(t * 0.12) * 0.08;

        const cursorInfluence = Math.max(0, (scroll - 0.5) * 2);
        groupRef.current.rotation.y = t * 0.03 + mouseCurrent.current.x * 0.4 * cursorInfluence;
        groupRef.current.rotation.x = mouseCurrent.current.y * 0.3 * cursorInfluence;
        groupRef.current.rotation.z = Math.sin(t * 0.15) * 0.02;

        groupRef.current.visible = scroll > 0.45;
    });

    return (
        <group ref={groupRef} position={[0, 0, -18]}>
            <primitive object={model} />
        </group>
    );
}

export function InteractiveMesh({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    return (
        <group>
            <PortalGate scrollYProgress={scrollYProgress} />
            <ChaserShip scrollYProgress={scrollYProgress} />
            <TargetShip scrollYProgress={scrollYProgress} />
            <LaserBolts scrollYProgress={scrollYProgress} />
            <HitSparks scrollYProgress={scrollYProgress} />
            <BlackHole scrollYProgress={scrollYProgress} />
        </group>
    );
}

useGLTF.preload("/models/portal_gate_sci-fi_compressed.glb");
useGLTF.preload("/models/voidwalker_v1_-_early_version_shuttle_craft.glb");
useGLTF.preload("/models/second_hand_star_fighter.glb");
useGLTF.preload("/models/black_hole.glb");
