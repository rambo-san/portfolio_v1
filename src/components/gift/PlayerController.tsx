'use client';

/* eslint-disable react-hooks/immutability -- R3F's frame loop intentionally mutates the shared input ref and Three camera, never React render state. */

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { PerspectiveCamera } from 'three';
import type { SceneProps } from './GiftScene';
import { firstRoom, roomColliders } from './rooms';
import { moveWithCollision, normalizeMovement, simulationDelta } from './collision';

export function PlayerController({ input, playing, onNear, onStep }: Pick<SceneProps,'input'|'playing'|'onNear'|'onStep'>) {
  const keys = useRef(new Set<string>());
  const motion = useRef({ yaw:0, pitch:0, distance:0, stepDistance:0, near:false, reset:0 });
  const reducedMotion = useRef(false);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { reducedMotion.current = query.matches; };
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (!playing || (e.target instanceof HTMLElement && e.target.closest('input,textarea,[contenteditable="true"]'))) return;
      if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) {
        e.preventDefault(); keys.current.add(e.code);
      }
    };
    const up = (e: KeyboardEvent) => { keys.current.delete(e.code); };
    const look = (e: MouseEvent) => {
      if (playing && document.pointerLockElement) {
        input.current.yaw -= e.movementX * .002;
        input.current.pitch -= e.movementY * .002;
      }
    };
    const reset = () => keys.current.clear();
    document.addEventListener('keydown', down); document.addEventListener('keyup', up);
    document.addEventListener('mousemove', look); window.addEventListener('blur', reset);
    return () => {
      document.removeEventListener('keydown', down); document.removeEventListener('keyup', up);
      document.removeEventListener('mousemove', look); window.removeEventListener('blur', reset); reset();
    };
  }, [input, playing]);

  useFrame(({ camera }, frameDelta) => {
    const dt = simulationDelta(frameDelta);
    const state = motion.current;
    const control = input.current;
    if (state.reset !== control.resetVersion) {
      keys.current.clear(); state.reset = control.resetVersion; state.stepDistance = 0;
    }
    if (playing) {
      state.yaw += control.yaw;
      state.pitch = Math.max(-1.39,Math.min(1.39,state.pitch + control.pitch));
    }
    control.yaw = control.pitch = 0;
    camera.rotation.set(state.pitch,state.yaw,0,'YXZ');
    const toX = firstRoom.item.position[0] - camera.position.x;
    const toZ = firstRoom.item.position[2] - camera.position.z;
    const distance = Math.hypot(toX,toZ);
    const facing = distance > 0 ? (-Math.sin(state.yaw)*toX-Math.cos(state.yaw)*toZ)/distance : 1;
    const near = distance < 2.35 && facing > .65 && Math.abs(state.pitch) < .65;
    if (near !== state.near) { state.near = near; onNear(near); }
    if (!playing) {
      control.velocityX = control.velocityZ = 0;
      camera.position.y = 1.65;
      const perspective = camera as PerspectiveCamera;
      if (perspective.fov !== 64) { perspective.fov = 64; perspective.updateProjectionMatrix(); }
      return;
    }
    const k = keys.current;
    const direction = normalizeMovement(
      control.moveX + Number(k.has('KeyD') || k.has('ArrowRight')) - Number(k.has('KeyA') || k.has('ArrowLeft')),
      control.moveZ + Number(k.has('KeyS') || k.has('ArrowDown')) - Number(k.has('KeyW') || k.has('ArrowUp')),
    );
    const worldX = direction.x*Math.cos(state.yaw)+direction.z*Math.sin(state.yaw);
    const worldZ = direction.z*Math.cos(state.yaw)-direction.x*Math.sin(state.yaw);
    const approaching = worldX*toX+worldZ*toZ > 0;
    const speed = near && approaching ? 1.7 : 3;
    const blend = 1 - Math.exp(-12*dt);
    control.velocityX += (worldX*speed-control.velocityX)*blend;
    control.velocityZ += (worldZ*speed-control.velocityZ)*blend;
    const next = moveWithCollision(camera.position,{x:control.velocityX*dt,z:control.velocityZ*dt},firstRoom.floors,roomColliders);
    const travelled = Math.hypot(next.x-camera.position.x,next.z-camera.position.z);
    camera.position.x = next.x; camera.position.z = next.z;
    state.distance += travelled; state.stepDistance += travelled;
    if (state.stepDistance > .9) { state.stepDistance = 0; onStep(); }
    const moving = travelled > .0005;
    camera.position.y = 1.65 + (moving && !reducedMotion.current ? Math.sin(state.distance*8)*.018 : 0);
    const perspective = camera as PerspectiveCamera;
    const fov = moving && !reducedMotion.current ? 65.5 : 64;
    perspective.fov += (fov-perspective.fov)*(1-Math.exp(-8*dt));
    perspective.updateProjectionMatrix();
  });
  return null;
}
