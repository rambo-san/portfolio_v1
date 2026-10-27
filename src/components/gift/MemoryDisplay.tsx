'use client';

import {Suspense,useEffect,useState} from 'react';
import {useLoader} from '@react-three/fiber';
import {useVideoTexture} from '@react-three/drei';
import {SRGBColorSpace,TextureLoader} from 'three';
import type {WorldItem,WorldRoom} from './rooms';
import type {GiftContent} from './content';
import type {PrivateMediaStore} from './private-media';

export function useMemoryUrl(item:WorldItem,content:GiftContent,media?:PrivateMediaStore){
  const storagePath=content.rooms[item.roomId]?.items[item.id]?.storagePath;
  const [state,setState]=useState<{path:string;url:string;error:boolean}|null>(null);
  useEffect(()=>{
    if(!storagePath||!media)return;
    let active=true;
    void media.resolve(storagePath).then(url=>{if(active)setState({path:storagePath,url,error:false});}).catch(()=>{if(active)setState({path:storagePath,url:'',error:true});});
    return()=>{active=false;};
  },[storagePath,media]);
  if(!media)return {url:item.src,error:false};
  if(!storagePath)return {url:item.kind==='photo'?'/gift/placeholders/memory-card.svg':'',error:false};
  return state?.path===storagePath?state:{url:'',error:false};
}

function Photo({url}:{url:string}){
  const texture=useLoader(TextureLoader,url);
  useEffect(()=>()=>{if(url.startsWith('blob:')){texture.dispose();useLoader.clear(TextureLoader,url);}},[texture,url]);
  return <mesh position={[0,0,.091]}><planeGeometry args={[1.45,1.81]}/><meshBasicMaterial map={texture} map-colorSpace={SRGBColorSpace}/></mesh>;
}
function Video({url,active}:{url:string;active:boolean}){
  const texture=useVideoTexture(url,{start:false,muted:true,loop:true,playsInline:true,unsuspend:'loadeddata'});
  useEffect(()=>{
    const video=texture.image as HTMLVideoElement;
    if(active)void video.play().catch(()=>{/* Full-screen viewer offers explicit native play controls. */});else video.pause();
    return()=>video.pause();
  },[texture,active]);
  return <mesh position={[0,0,.091]}><planeGeometry args={[2.5,1.4]}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>;
}

export function MemoryDisplay({item,room,highlighted,active,content,media}:{item:WorldItem;room:WorldRoom;highlighted:boolean;active:boolean;content:GiftContent;media?:PrivateMediaStore}){
  const {url}=useMemoryUrl(item,content,media);
  const video=item.kind==='video';
  if(item.kind==='letter')return <group position={item.position}>
    <mesh position={[0,-.65,0]}><boxGeometry args={[1.3,1.1,1.3]}/><meshStandardMaterial color="#d9b58b"/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.06,0]}><boxGeometry args={[.75,.5,.05]}/><meshStandardMaterial color={highlighted?'#ffc56e':'#fff6e8'}/></mesh>
    <mesh position={[0,.02,0]}><sphereGeometry args={[.08,8,6]}/><meshStandardMaterial color="#f16d65"/></mesh>
  </group>;
  return <group position={item.position} rotation={[0,item.rotY,room.style==='cluster'?.08:0]}>
    {room.style==='pedestal'&&<mesh position={[0,-1.1,0]}><boxGeometry args={[1.24,1.04,1.24]}/><meshStandardMaterial color="#f4dbbf"/></mesh>}
    <mesh><boxGeometry args={[video?2.7:1.65,video?1.6:2.05,.16]}/><meshStandardMaterial color={highlighted?'#f4b47b':video?'#514354':'#fff6e8'} emissive={highlighted?'#9b6227':'#000000'} emissiveIntensity={.15}/></mesh>
    {url&&<Suspense fallback={null}>{video?<Video url={url} active={active}/>:<Photo url={url}/>}</Suspense>}
    {room.style==='string'&&<mesh position={[0,1.4,0]}><boxGeometry args={[.025,1,.025]}/><meshStandardMaterial color="#685a54"/></mesh>}
  </group>;
}
