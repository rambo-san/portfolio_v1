'use client';

import {RoundedBox} from '@react-three/drei';
import {useGalleryMaterials} from './GalleryMaterials';
import {Suspense,useEffect,useState,useRef} from 'react';
import {useLoader,useFrame} from '@react-three/fiber';
import {SRGBColorSpace,TextureLoader,VideoTexture,type Group} from 'three';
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

function fitArtwork(aspect:number,video:boolean):[number,number]{
  if(video){
    if(aspect<1){const h=1.95;return [Math.max(.95,Math.min(1.6,h*aspect)),h];}
    const w=2.5;return [w,Math.max(1.2,Math.min(1.8,w/aspect))];
  }
  if(aspect>1){const w=2.35;return [w,Math.max(1.05,Math.min(1.85,w/aspect))];}
  const h=1.81;return [Math.max(.95,Math.min(1.75,h*aspect)),h];
}

function Photo({url,width,height,onAspect}:{url:string;width:number;height:number;onAspect:(aspect:number)=>void}){
  const texture=useLoader(TextureLoader,url);
  useEffect(()=>{
    const image=texture.image as {width?:number;height?:number}|undefined;
    if(image?.width&&image?.height)onAspect(image.width/image.height);
  },[texture,onAspect]);
  useEffect(()=>()=>{if(url.startsWith('blob:')){texture.dispose();useLoader.clear(TextureLoader,url);}},[texture,url]);
  return <mesh position={[0,0,.161]}><planeGeometry args={[width,height]}/><meshBasicMaterial map={texture} map-colorSpace={SRGBColorSpace}/></mesh>;
}
function Video({url,active,width,height,onAspect}:{url:string;active:boolean;width:number;height:number;onAspect:(aspect:number)=>void}){
  const [texture,setTexture]=useState<VideoTexture|null>(null);
  useEffect(()=>{
    // Each display owns its player, even when two items refer to the same clip.
    const video=document.createElement('video');video.muted=true;video.loop=true;video.playsInline=true;video.preload='auto';video.crossOrigin='anonymous';
    const next=new VideoTexture(video);next.colorSpace=SRGBColorSpace;
    const ready=()=>{
      if(video.videoWidth&&video.videoHeight)onAspect(video.videoWidth/video.videoHeight);
      next.needsUpdate=true;setTexture(next);
    };
    video.addEventListener('loadeddata',ready);video.src=url;video.load();
    return()=>{video.removeEventListener('loadeddata',ready);video.pause();video.removeAttribute('src');video.load();next.dispose();};
  },[url,onAspect]);
  useEffect(()=>{
    if(!texture)return;
    const video=texture.image as HTMLVideoElement;
    if(active)void video.play().catch(()=>{/* Full-screen viewer offers explicit native play controls. */});else video.pause();
    return()=>video.pause();
  },[texture,active]);
  return <mesh position={[0,0,.161]}><planeGeometry args={[width,height]}/><meshBasicMaterial key={texture?.uuid??'video-pending'} map={texture} color={texture?'#ffffff':'#514354'} toneMapped={false}/></mesh>;
}

export function MemoryDisplay({item,room,highlighted,active,content,media,discovered}:{item:WorldItem;room:WorldRoom;highlighted:boolean;active:boolean;content:GiftContent;media?:PrivateMediaStore;discovered:boolean}){
  const {url}=useMemoryUrl(item,content,media);
  const video=item.kind==='video';
  const [aspect,setAspect]=useState(video?2.5/1.4:1.45/1.81);
  const [artW,artH]=fitArtwork(aspect,video);
  const materials=useGalleryMaterials();
  const painting=useRef<Group>(null);
  useFrame((_,dt)=>{if(painting.current)painting.current.rotation.y+=(item.rotY+(discovered ? .65 : 0)-painting.current.rotation.y)*(1-Math.exp(-5*dt));});
  const standHeight=Math.max(.3,item.position[1]-1.1);
  if(item.kind==='door')return null;
  if(item.kind==='egg')return <group position={item.position} rotation={[0,item.rotY,0]} ref={painting}>
    <mesh><boxGeometry args={[item.id==='hidden-plaque'?.65:1.2,item.id==='hidden-plaque'?.4:1.4,.12]}/><meshStandardMaterial color={highlighted?'#e9bb58':'#b38a6f'}/></mesh>
    <mesh position={[0,0,.1]}><icosahedronGeometry args={[.22,0]}/><meshStandardMaterial color={discovered?'#f16d65':'#fff0d9'}/></mesh>
  </group>;
  if(item.kind==='letter'||item.kind==='bonus')return <group position={item.position}>
    <mesh position={[0,-.65,0]}><boxGeometry args={[1.3,1.1,1.3]}/><meshStandardMaterial color="#58402c" roughness={.5}/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.06,0]}><boxGeometry args={[.75,.5,.05]}/><meshStandardMaterial color={highlighted?'#ffc56e':'#fff6e8'}/></mesh>
    <mesh position={[0,.02,0]}><sphereGeometry args={[.08,8,6]}/><meshStandardMaterial color="#f16d65"/></mesh>
  </group>;
  return <group position={item.position} rotation={[0,item.rotY,room.style==='cluster'?.08:0]}>
    {room.style==='pedestal'&&<mesh position={[0,-item.position[1]+standHeight/2,0]}><boxGeometry args={[1.24,standHeight,1.24]}/><meshStandardMaterial color="#605c53" roughness={.8}/></mesh>}
    <RoundedBox args={[artW+.35,artH+.39,.26]} radius={.035} smoothness={2}><meshStandardMaterial color={highlighted?'#b89c67':'#302a22'} emissive={highlighted?'#9b6227':'#000000'} emissiveIntensity={.15}/></RoundedBox>
    <mesh position={[0,0,.14]}><boxGeometry args={[artW+.15,artH+.19,.025]}/><meshStandardMaterial color="#e8e0d1" roughness={.9}/></mesh>
    <mesh position={[0,-(artH/2+.22),.02]} material={materials.metal}><boxGeometry args={[.55,.1,.025]}/></mesh>
    {url&&<Suspense fallback={null}>{video?<Video url={url} active={active} width={artW} height={artH} onAspect={setAspect}/>:<Photo url={url} width={artW} height={artH} onAspect={setAspect}/>}</Suspense>}
    {(room.style==='string'||room.style==='cluster')&&<mesh position={[0,artH/2+.3,0]}><boxGeometry args={[.025,.8,.025]}/><meshStandardMaterial color="#685a54"/></mesh>}
  </group>;
}
