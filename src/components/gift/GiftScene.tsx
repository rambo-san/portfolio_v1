'use client';

import { Suspense, useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useLoader, useThree,useFrame } from '@react-three/fiber';
import { useProgress } from '@react-three/drei';
import { TextureLoader,type Group } from 'three';
import { WorldRoomView } from './WorldRoomView';
import { firstRoom, allRooms, hallFloors, hallWalls,worldItems } from './rooms';
import type { GiftInput,PlayerPose } from './controller';
import { PlayerController } from './PlayerController';
import type { GiftContent } from './content';
import type { PrivateMediaStore } from './private-media';
import {Collectibles} from './Collectibles';
import {GalleryMaterials} from './GalleryMaterials';
import {WorldPlants} from './WorldPlants';

function BonusDoor({unlocked}:{unlocked:boolean}){
  const hinge=useRef<Group>(null);
  useFrame((_,dt)=>{if(hinge.current)hinge.current.rotation.y+=((unlocked?Math.PI/2:0)-hinge.current.rotation.y)*(1-Math.exp(-4*dt));});
  return <group ref={hinge} position={[6.1,0,-97.4]}><mesh position={[0,1.6,1.4]}><boxGeometry args={[.18,3.2,2.8]}/><meshStandardMaterial color={unlocked?'#a48854':'#40392e'}/></mesh><mesh position={[-.15,1.5,2.4]}><sphereGeometry args={[.1,8,6]}/><meshStandardMaterial color="#fbe4a8"/></mesh></group>;
}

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

export function clearFailedAssets(privateUrls:string[] = []) {
  const sources=new Set([firstRoom.item.src,...worldItems.filter(item=>item.kind==='photo').map(item=>item.src),...privateUrls]);
  for(const url of sources)useLoader.clear(TextureLoader,url);
}

export type SceneProps = {
  input: MutableRefObject<GiftInput>;
  pose: MutableRefObject<PlayerPose>;
  playing: boolean;
  walking:boolean;
  onSelect:(id:string)=>void;
  highlighted: boolean;
  nearId:string|null;
  loadedRooms:number[];
  content:GiftContent;
  media?:PrivateMediaStore;
  collected:string[];
  discovered:string[];
  unlocked:boolean;
  onCollect:(id:string)=>void;
  onReady: () => void;
  onNear: (itemId:string|null) => void;
  onRoom:(index:number)=>void;
  onStep: () => void;
  onContextLost: () => void;
  onProgress: (progress: {loaded:number;total:number}) => void;
};

const initialCamera={position:firstRoom.spawn, fov:64, near:.1, far:35};
const rendererOptions={antialias:true,alpha:false};
export default function GiftScene(props: SceneProps) {
  const { onReady, nearId, loadedRooms, content, media, onProgress, onContextLost,collected,discovered,unlocked,onRoom:onRoomChange,onSelect } = props;
  const [roomIndex,setRoomIndex]=useState(0);
  const onRoom=useCallback((index:number)=>{setRoomIndex(index);onRoomChange(index);},[onRoomChange]);
  const [activeVideos,setActiveVideos]=useState<string[]>([]);
  const onVideos=useCallback((ids:string[])=>setActiveVideos(ids),[]);
  return <><ProgressReport onProgress={onProgress} /><Canvas aria-label="Walkable modern memory gallery" camera={initialCamera} dpr={[1,1.5]} gl={rendererOptions} fallback={null}>
    <color attach="background" args={['#282722']} />
    <fog attach="fog" args={['#282722',18,38]} />
    <hemisphereLight args={['#fff1dc','#52534d',1]} />
    <directionalLight position={[3,8,4]} intensity={.6} color="#fff0d9" /><GalleryMaterials>
    <PlayerController {...props} onRoom={onRoom} onVideos={onVideos} />
    <ContextEvents onContextLost={onContextLost} />
    {hallFloors.map((f,i)=><mesh key={`hallfloor-${i}`} position={[0,-.12,(f.minZ+f.maxZ)/2]}><boxGeometry args={[2.8,.24,4]}/><meshStandardMaterial color="#594333"/></mesh>)}
    {hallWalls.map((w,i)=><mesh key={`hallwall-${i}`} position={[(w.minX+w.maxX)/2,2,(w.minZ+w.maxZ)/2]}><boxGeometry args={[w.maxX-w.minX,4,w.maxZ-w.minZ]}/><meshStandardMaterial color="#a8a397"/></mesh>)}
    {hallFloors.map((f,i)=><mesh key={`hall-ceiling-${i}`} position={[0,4.07,(f.minZ+f.maxZ)/2]}><boxGeometry args={[2.8,.14,4]}/><meshStandardMaterial color="#a7a297" roughness={1}/></mesh>)}
    {allRooms.map(room=><WorldRoomView onSelect={onSelect} key={room.id} room={room} lit={Math.abs(room.index-roomIndex)<=1} loaded={loadedRooms.includes(room.index)} nearId={nearId} activeVideos={activeVideos} content={content} media={media} discovered={discovered}/>)}
    <Collectibles collected={collected}/><WorldPlants/><BonusDoor unlocked={unlocked}/>
    <Suspense fallback={null}><Ready onReady={onReady} /></Suspense></GalleryMaterials>
  </Canvas></>;
}
