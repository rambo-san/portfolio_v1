'use client';

import type {WorldRoom} from './rooms';
import type {GiftContent} from './content';
import type {PrivateMediaStore} from './private-media';
import {MemoryDisplay} from './MemoryDisplay';

export function WorldRoomView({room,loaded,nearId,activeVideos,content,media,discovered}:{room:WorldRoom;loaded:boolean;nearId:string|null;activeVideos:string[];content:GiftContent;media?:PrivateMediaStore;discovered:string[]}){
  const z=room.center[2],x=room.center[0];
  return <group>
    <mesh position={[x,-.12,z]}><boxGeometry args={[12,.24,12]}/><meshStandardMaterial color={room.theme.floor}/></mesh>
    {room.walls.map((w,i)=><mesh key={i} position={[(w.minX+w.maxX)/2,2,(w.minZ+w.maxZ)/2]}><boxGeometry args={[w.maxX-w.minX,4,w.maxZ-w.minZ]}/><meshStandardMaterial color={room.theme.wall}/></mesh>)}
    {[-1,1].filter(direction=>!(room.index===0&&direction===1)&&!(room.index>=6&&direction===-1)).map(direction=><mesh key={direction} position={[x,3.55,z+direction*6]}><boxGeometry args={[2.8,.9,.25]}/><meshStandardMaterial color={room.theme.wall}/></mesh>)}
    <mesh position={[x,.014,z]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[2.1,48]}/><meshStandardMaterial color={room.theme.accent}/></mesh>
    <mesh position={[x,.021,z]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[1.9,1.94,48]}/><meshStandardMaterial color="#fff6e8"/></mesh>
    {loaded&&room.items.map(item=><MemoryDisplay key={item.id} item={item} room={room} highlighted={nearId===item.id} active={activeVideos.includes(item.id)} content={content} media={media} discovered={discovered.includes(item.id)}/>)}
  </group>;
}
