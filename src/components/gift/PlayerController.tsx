'use client';

/* eslint-disable react-hooks/immutability -- R3F's frame loop intentionally mutates the shared input ref and Three camera, never React render state. */

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { PerspectiveCamera } from 'three';
import type { SceneProps } from './GiftScene';
import { worldFloors, nearbyItem, currentRoomIndex, activeVideoIds,collisionForProgress,allHearts } from './rooms';
import {lookStep,pointerLookDelta,discardStaleKeys} from './controller';
import { moveWithCollision, normalizeMovement, simulationDelta } from './collision';

export function PlayerController({ input, playing, onNear, onStep, onRoom, onVideos,collected,unlocked,onCollect,pose,walking,content }: Pick<SceneProps,'input'|'playing'|'onNear'|'onStep'|'onRoom'|'collected'|'unlocked'|'onCollect'|'pose'|'walking'|'content'> & {onVideos:(ids:string[])=>void}) {
  const keys = useRef(new Map<string,number>());
  const motion = useRef({ yaw:0, pitch:0,targetYaw:0,targetPitch:0, distance:0, stepDistance:0, near:null as string|null, reset:0,room:0,videos:'' });
  const reducedMotion = useRef(false);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { reducedMotion.current = query.matches; };
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (!playing || !walking || (e.target instanceof HTMLElement && e.target.closest('input,textarea,[contenteditable="true"]'))) return;
      if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) {
        e.preventDefault(); keys.current.set(e.code,input.current.resetVersion);
      }
    };
    const up = (e: KeyboardEvent) => { keys.current.delete(e.code); };
    const look = (e: MouseEvent) => {
      if (playing && document.pointerLockElement) {
        const delta=pointerLookDelta(e.movementX,e.movementY,.002);
        input.current.yaw+=delta.yaw;input.current.pitch+=delta.pitch;
      }
    };
    const reset = () => keys.current.clear();
    document.addEventListener('keydown', down); document.addEventListener('keyup', up);
    document.addEventListener('mousemove', look); window.addEventListener('blur', reset);window.addEventListener('resize',reset);document.addEventListener('visibilitychange',reset);
    return () => {
      document.removeEventListener('keydown', down); document.removeEventListener('keyup', up);
      document.removeEventListener('mousemove', look); window.removeEventListener('blur', reset);window.removeEventListener('resize',reset);document.removeEventListener('visibilitychange',reset); reset();
    };
  }, [input, playing,walking]);

  useFrame(({ camera }, frameDelta) => {
    const dt = simulationDelta(frameDelta);
    const state = motion.current;
    const control = input.current;
    if (state.reset !== control.resetVersion) {
      discardStaleKeys(keys.current,control.resetVersion);state.reset = control.resetVersion; state.stepDistance = 0;
    }
    if (playing) {
      const look=lookStep({yaw:state.targetYaw,pitch:state.targetPitch},control);
      state.targetYaw=look.yaw;state.targetPitch=look.pitch;
      const blend=1-Math.exp(-28*dt);state.yaw+=(state.targetYaw-state.yaw)*blend;state.pitch+=(state.targetPitch-state.pitch)*blend;
    }else{state.targetYaw=state.yaw;state.targetPitch=state.pitch;
    }
    control.yaw = control.pitch = 0;
    if(control.relocate){
      const destination=control.relocate;control.relocate=undefined;discardStaleKeys(keys.current,control.resetVersion);
      camera.position.set(destination.x,1.65,destination.z);state.yaw=state.targetYaw=destination.yaw;state.pitch=state.targetPitch=0;
      control.velocityX=control.velocityZ=0;
    }
    camera.rotation.set(state.pitch,state.yaw,0,'YXZ');
    pose.current.x=camera.position.x;pose.current.z=camera.position.z;pose.current.yaw=state.yaw;pose.current.pitch=state.pitch;
    const target=nearbyItem(camera.position.x,camera.position.z,state.yaw,state.pitch);
    const near=Boolean(target),nearId=target?.id??null;
    const toX=(target?.position[0]??camera.position.x)-camera.position.x;
    const toZ=(target?.position[2]??camera.position.z)-camera.position.z;
    if(nearId!==state.near){state.near=nearId;onNear(nearId);}
    const room=camera.position.x>8?7:currentRoomIndex(camera.position.z);
    if(room!==state.room){state.room=room;onRoom(room);}
    const videos=activeVideoIds(camera.position.x,camera.position.z,playing);
    if(videos.join(',')!==state.videos){state.videos=videos.join(',');onVideos(videos);}
    if (!playing) {
      control.velocityX = control.velocityZ = 0;
      camera.position.y = 1.65;
      const perspective = camera as PerspectiveCamera;
      if (perspective.fov !== 64) { perspective.fov = 64; perspective.updateProjectionMatrix(); }
      return;
    }
    const k = keys.current;
    const direction = !walking?{x:0,z:0}:normalizeMovement(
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
    const next = moveWithCollision(camera.position,{x:control.velocityX*dt,z:control.velocityZ*dt},worldFloors,collisionForProgress(unlocked,content.games));
    const travelled = Math.hypot(next.x-camera.position.x,next.z-camera.position.z);
    if(Math.abs(next.x-camera.position.x)<.00001)control.velocityX=0;
    if(Math.abs(next.z-camera.position.z)<.00001)control.velocityZ=0;
    camera.position.x = next.x; camera.position.z = next.z;
    state.distance += travelled; state.stepDistance += travelled;
    for(const heart of allHearts){if(!collected.includes(heart.id)&&Math.hypot(camera.position.x-heart.position[0],camera.position.z-heart.position[2])<.7)onCollect(heart.id);}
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
