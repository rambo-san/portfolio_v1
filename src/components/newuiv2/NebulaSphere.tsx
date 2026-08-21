"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { MotionValue } from "framer-motion";
import * as THREE from "three";

/**
 * Nebula Skybox Sphere — the ENVIRONMENT wrapping the entire scene.
 *
 * The camera is always inside. The sphere is scaled very large (50 units)
 * so the nebula textures appear as a distant skybox. Interior faces are
 * rendered via BackSide material so you see the inside surface.
 *
 * Cursor-reactive: mouse movement slowly rotates the nebula environment,
 * giving an interactive "looking around" feel.
 */
export function NebulaSphere({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const groupRef = useRef<THREE.Group>(null);
    const { scene } = useGLTF("/models/free_-_skybox_space_nebula.glb");

    const model = useMemo(() => {
        const group = new THREE.Group();
        const clone = scene.clone();

        // Scale large — this is a skybox, not an object
        const box = new THREE.Box3().setFromObject(clone);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const targetSize = 50; // Very large — wraps entire scene
        const scale = maxDim > 0 ? targetSize / maxDim : 1;
        clone.scale.multiplyScalar(scale);

        // Center at origin
        const center = box.getCenter(new THREE.Vector3());
        clone.position.sub(center.multiplyScalar(scale));

        // Render both sides so interior is visible from inside
        clone.traverse((child) => {
            if (child instanceof THREE.Mesh && child.material) {
                const fixMat = (mat: THREE.Material) => {
                    mat.side = THREE.DoubleSide;
                };
                if (Array.isArray(child.material)) {
                    child.material.forEach(fixMat);
                } else {
                    fixMat(child.material);
                }
            }
        });


        group.add(clone);
        return group;
    }, [scene]);

    // Smooth mouse tracking for interactive look-around
    const mouseCurrent = useRef({ x: 0, y: 0 });

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.getElapsedTime();

        // Smooth cursor tracking
        mouseCurrent.current.x += (state.pointer.x - mouseCurrent.current.x) * 0.02;
        mouseCurrent.current.y += (state.pointer.y - mouseCurrent.current.y) * 0.02;

        // Very slow base rotation + cursor-reactive rotation
        // Moving your mouse "looks around" the nebula interior
        groupRef.current.rotation.y = t * 0.005 + mouseCurrent.current.x * 0.1;
        groupRef.current.rotation.x = mouseCurrent.current.y * 0.06;
    });

    return (
        <group ref={groupRef} position={[0, 0, 0]}>
            <primitive object={model} />
        </group>
    );
}

useGLTF.preload("/models/free_-_skybox_space_nebula.glb");
