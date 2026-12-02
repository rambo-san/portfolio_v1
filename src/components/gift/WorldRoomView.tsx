'use client';
import {useEffect,useMemo} from 'react';
import {Object3D} from 'three';
import type {WorldRoom} from './rooms';
import {isGameItemActive, type GiftContent} from './content';
import type {PrivateMediaStore} from './private-media';
import {GameDisplay} from './GameDisplay';
import {MemoryDisplay} from './MemoryDisplay';
import {useGalleryMaterials} from './GalleryMaterials';
function ExhibitLight({x,z,side}:{x:number;z:number;side:number}){
  const target=useMemo(()=>new Object3D(),[]);
  useEffect(()=>{target.position.set(x+side*3.5,1.6,z-4.8);},[target,x,z,side]);
  return <><primitive object={target}/><spotLight position={[x+side*2.4,3.65,z-1]} target={target} color="#ffe7c7" intensity={32} distance={12} angle={.55} penumbra={.7} decay={2}/></>;
}
export function WorldRoomView({room,loaded,nearId,activeVideos,content,media,discovered,lit,onSelect}:{room:WorldRoom;loaded:boolean;nearId:string|null;activeVideos:string[];content:GiftContent;media?:PrivateMediaStore;discovered:string[];lit:boolean;onSelect:(id:string)=>void}){
  const z=room.center[2],x=room.center[0];const materials=useGalleryMaterials();
  return <group>
    <mesh position={[x,-.12,z]} material={materials.wood}><boxGeometry args={[12,.24,12]}/></mesh>
    {Array.from({length:11},(_,i)=><mesh key={`seam-${i}`} position={[x-5+i,.003,z]}><boxGeometry args={[.012,.006,12]}/><meshStandardMaterial color="#211c17" roughness={1}/></mesh>)}
    {room.walls.map((w,i)=><group key={i}><mesh position={[(w.minX+w.maxX)/2,2,(w.minZ+w.maxZ)/2]} material={materials.concrete}><boxGeometry args={[w.maxX-w.minX,4,w.maxZ-w.minZ]}/></mesh><mesh position={[(w.minX+w.maxX)/2,.09,(w.minZ+w.maxZ)/2]} material={materials.metal}><boxGeometry args={[w.maxX-w.minX+.025,.18,w.maxZ-w.minZ+.025]}/></mesh></group>)}
    {[-1,1].filter(direction=>!(room.index===0&&direction===1)&&!(room.index>=6&&direction===-1)).map(direction=><mesh key={direction} position={[x,3.55,z+direction*6]} material={materials.concrete}><boxGeometry args={[2.8,.9,.25]}/></mesh>)}
    <mesh position={[x,4.07,z]}><boxGeometry args={[12,.14,12]}/><meshStandardMaterial color="#a7a297" roughness={1}/></mesh>
    {[-1,1].map(side=><group key={side}>
      <mesh position={[x+side*2.4,3.84,z]} material={materials.metal}><boxGeometry args={[.08,.08,9]}/></mesh>
      {[-3,0,3].map(offset=><group key={offset} position={[x+side*2.4,3.64,z+offset]} rotation={[.55,0,side*.35]}><mesh material={materials.metal}><cylinderGeometry args={[.13,.13,.32,24]}/></mesh><mesh position={[0,-.166,0]} rotation={[Math.PI/2,0,0]}><circleGeometry args={[.108,32]}/><meshStandardMaterial color="#fff2db" emissive="#ffd29a" emissiveIntensity={2}/></mesh></group>)}
      <mesh position={[x+side*5.86,2,z]}><boxGeometry args={[.025,3.8,.025]}/><meshStandardMaterial color="#ffe7bf" emissive="#ffcb80" emissiveIntensity={1}/></mesh>
      {lit&&<ExhibitLight x={x} z={z} side={side}/>}
    </group>)}
    {lit&&<pointLight position={[x,3.2,z+2]} color="#fff0dc" intensity={13} distance={10} decay={2}/>}
    <mesh position={[x-2.5,.008,z-2.5]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[1.15,32]}/><meshBasicMaterial color="#17130e" transparent opacity={.12} depthWrite={false}/></mesh>
    {room.index>0&&room.index<6&&<group position={[x-3.7,0,z+3]}><mesh position={[0,.48,0]} material={materials.wood}><boxGeometry args={[2,.14,.65]}/></mesh>{[-.75,.75].map(a=><mesh key={a} position={[a,.22,0]} material={materials.metal}><boxGeometry args={[.08,.44,.5]}/></mesh>)}<mesh position={[0,.007,0]}><boxGeometry args={[2.1,.01,.8]}/><meshBasicMaterial color="#17130e" transparent opacity={.16}/></mesh></group>}
    {loaded&&room.items.map(item=><group key={item.id} onClick={e=>{e.stopPropagation();onSelect(item.id);}}>{item.kind==='game'||item.kind==='clue'?(isGameItemActive(item.id,item.kind,content.games)?<GameDisplay key={item.id} item={item} highlighted={nearId===item.id}/>:null):<MemoryDisplay key={item.id} item={item} room={room} highlighted={nearId===item.id} active={activeVideos.includes(item.id)} content={content} media={media} discovered={discovered.includes(item.id)}/>}</group>)}
  </group>;
}
