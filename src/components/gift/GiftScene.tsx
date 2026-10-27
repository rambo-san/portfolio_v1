'use client';

import { Suspense, useCallback, useEffect, useState, type MutableRefObject } from 'react';
import { Canvas, useLoader, useThree } from '@react-three/fiber';
import { useProgress } from '@react-three/drei';
import { TextureLoader } from 'three';
import { WorldRoomView } from './WorldRoomView';
import { firstRoom, worldRooms, hallFloors, hallWalls } from './rooms';
import type { GiftInput } from './controller';
import { PlayerController } from './PlayerController';
import type { GiftContent } from './content';
import type { PrivateMediaStore } from './private-media';

function Ready({ onReady }: { onReady: () => void }) {
  useLoader(TextureLoader,firstRoom.item.src);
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
  nearId:string|null;
  loadedRooms:number[];
  content:GiftContent;
  media?:PrivateMediaStore;
  onReady: () => void;
  onNear: (itemId:string|null) => void;
  onRoom:(index:number)=>void;
  onStep: () => void;
  onContextLost: () => void;
  onProgress: (progress: {loaded:number;total:number}) => void;
};

export default function GiftScene(props: SceneProps) {
  const { onReady, nearId, loadedRooms, content, media, onProgress, onContextLost } = props;
  const [activeVideos,setActiveVideos]=useState<string[]>([]);
  const onVideos=useCallback((ids:string[])=>setActiveVideos(ids),[]);
  return <><ProgressReport onProgress={onProgress} /><Canvas aria-label="Walkable pastel room" camera={{position:firstRoom.spawn, fov:64, near:.1, far:35}} dpr={[1,1.5]} gl={{antialias:true,alpha:false}} fallback={null}>
    <color attach="background" args={['#e6d5e7']} />
    <fog attach="fog" args={['#e6d5e7',15,40]} />
    <hemisphereLight args={['#fff9e9','#c5ae91',2]} />
    <directionalLight position={[3,8,4]} intensity={2.2} color="#fff0d9" />
    <PlayerController {...props} onVideos={onVideos} />
    <ContextEvents onContextLost={onContextLost} />
    {hallFloors.map((f,i)=><mesh key={`hallfloor-${i}`} position={[0,-.12,(f.minZ+f.maxZ)/2]}><boxGeometry args={[2.8,.24,4]}/><meshStandardMaterial color="#eadcc8"/></mesh>)}
    {hallWalls.map((w,i)=><mesh key={`hallwall-${i}`} position={[(w.minX+w.maxX)/2,1.5,(w.minZ+w.maxZ)/2]}><boxGeometry args={[w.maxX-w.minX,3,w.maxZ-w.minZ]}/><meshStandardMaterial color="#d6c5da"/></mesh>)}
    {worldRooms.map(room=><WorldRoomView key={room.id} room={room} loaded={loadedRooms.includes(room.index)} nearId={nearId} activeVideos={activeVideos} content={content} media={media}/>)}
    <Suspense fallback={null}><Ready onReady={onReady} /></Suspense>
  </Canvas></>;
}
