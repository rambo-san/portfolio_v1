'use client';

import { Suspense, useEffect, type MutableRefObject } from 'react';
import { Canvas, useLoader, useThree } from '@react-three/fiber';
import { useProgress } from '@react-three/drei';
import { TextureLoader } from 'three';
import { Room } from './Room';
import { firstRoom } from './rooms';
import type { GiftInput } from './controller';
import { PlayerController } from './PlayerController';

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => { onReady(); }, [onReady]);
  return null;
}

function ProgressReport({ onProgress }: Pick<SceneProps,'onProgress'>) {
  const {loaded,total}=useProgress();
  useEffect(() => { onProgress({loaded,total}); },[loaded,total,onProgress]);
  return null;
}

function ContextEvents({ onContextLost }: Pick<SceneProps,'onContextLost'>) {
  const canvas=useThree(state=>state.gl.domElement);
  useEffect(() => {
    const lost=(e: Event) => {e.preventDefault();onContextLost();};
    canvas.addEventListener('webglcontextlost',lost);
    return () => canvas.removeEventListener('webglcontextlost',lost);
  },[canvas,onContextLost]);
  return null;
}

export function clearFailedAssets() { useLoader.clear(TextureLoader,firstRoom.item.src); }

export type SceneProps = {
  input: MutableRefObject<GiftInput>;
  playing: boolean;
  highlighted: boolean;
  onReady: () => void;
  onNear: (near: boolean) => void;
  onStep: () => void;
  onContextLost: () => void;
  onProgress: (progress: {loaded:number;total:number}) => void;
};

export default function GiftScene(props: SceneProps) {
  const { onReady, highlighted, onProgress, onContextLost } = props;
  return <><ProgressReport onProgress={onProgress} /><Canvas aria-label="Walkable pastel room" camera={{position:firstRoom.spawn, fov:64, near:.1, far:35}} dpr={[1,1.5]} gl={{antialias:true,alpha:false}} fallback={null}>
    <color attach="background" args={['#e6d5e7']} />
    <fog attach="fog" args={['#e6d5e7',12,30]} />
    <hemisphereLight args={['#fff9e9','#c5ae91',2]} />
    <directionalLight position={[3,8,4]} intensity={2.2} color="#fff0d9" />
    <PlayerController {...props} />
    <ContextEvents onContextLost={onContextLost} />
    <Suspense fallback={null}><Room highlighted={highlighted} /><Ready onReady={onReady} /></Suspense>
  </Canvas></>;
}
