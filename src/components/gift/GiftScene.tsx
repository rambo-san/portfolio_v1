'use client';

import { Suspense, useEffect, type MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { Room } from './Room';
import { firstRoom } from './rooms';
import type { GiftInput } from './controller';
import { PlayerController } from './PlayerController';

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => { onReady(); }, [onReady]);
  return null;
}

export type SceneProps = {
  input: MutableRefObject<GiftInput>;
  playing: boolean;
  highlighted: boolean;
  onReady: () => void;
  onNear: (near: boolean) => void;
  onStep: () => void;
  onContextLost: () => void;
};

export default function GiftScene(props: SceneProps) {
  const { onReady, highlighted } = props;
  return <Canvas camera={{position:firstRoom.spawn, fov:64, near:.1, far:35}} dpr={[1,1.5]} gl={{antialias:true,alpha:false}} fallback={<p>Your browser cannot open this 3D world.</p>}>
    <color attach="background" args={['#e6d5e7']} />
    <fog attach="fog" args={['#e6d5e7',12,30]} />
    <hemisphereLight args={['#fff9e9','#c5ae91',2]} />
    <directionalLight position={[3,8,4]} intensity={2.2} color="#fff0d9" />
    <PlayerController {...props} />
    <Suspense fallback={null}><Room highlighted={highlighted} /><Ready onReady={onReady} /></Suspense>
  </Canvas>;
}
