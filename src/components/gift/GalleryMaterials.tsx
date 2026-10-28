'use client';
import {createContext,useContext,useEffect,useMemo} from 'react';
import {CanvasTexture,RepeatWrapping,SRGBColorSpace,MeshStandardMaterial} from 'three';
import type {ReactNode} from 'react';
const Materials=createContext<{concrete:MeshStandardMaterial;wood:MeshStandardMaterial;metal:MeshStandardMaterial}|null>(null);
export function GalleryMaterials({children}:{children:ReactNode}){
  const materials=useMemo(()=>{
    function texture(wood:boolean){
      const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
      const ctx=canvas.getContext('2d')!;const data=ctx.createImageData(256,256);
      for(let y=0;y<256;y++)for(let x=0;x<256;x++){
        const i=(y*256+x)*4;const noise=((x*73856093^y*19349663)>>>0)%21-10;
        const grain=wood?Math.sin(x*.28+Math.sin(y*.018)*.25)*2+Math.sin(x*1.4+y*.006)*.7:0;
        const base=wood?[83,72,59]:[173,168,157];
        for(let c=0;c<3;c++)data.data[i+c]=base[c]+noise*(wood?.18:.3)+grain;
        data.data[i+3]=255;
      }
      ctx.putImageData(data,0,0);const tex=new CanvasTexture(canvas);tex.colorSpace=SRGBColorSpace;
      tex.wrapS=tex.wrapT=RepeatWrapping;tex.repeat.set(wood?5:3,wood?2:3);return tex;
    }
    return {concrete:new MeshStandardMaterial({map:texture(false),roughness:.92,color:'#ded9cd'}),wood:new MeshStandardMaterial({map:texture(true),roughness:.72}),metal:new MeshStandardMaterial({color:'#34332f',metalness:.5,roughness:.55})};
  },[]);
  useEffect(()=>()=>{for(const material of Object.values(materials)){material.map?.dispose();material.dispose();}},[materials]);
  return <Materials.Provider value={materials}>{children}</Materials.Provider>;
}
export function useGalleryMaterials(){const value=useContext(Materials);if(!value)throw new Error('Gallery materials unavailable');return value;}
