'use client';
import {useEffect,useMemo} from 'react';
import {CanvasTexture,SRGBColorSpace} from 'three';
import type {WorldItem} from './rooms';
import {useGalleryMaterials} from './GalleryMaterials';
export function GameDisplay({item,highlighted}:{item:WorldItem;highlighted:boolean}){
 const m=useGalleryMaterials();const clue=item.kind==='clue';const quiz=item.id==='quiz';const puzzle=item.id==='puzzle';
 const label=clue?item.id.replace('clue-','').toUpperCase():quiz?'A QUESTION OF US':puzzle?'PIECE BY PIECE':'A LITTLE KEEPSAKE';
 const texture=useMemo(()=>{const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const ctx=canvas.getContext('2d')!;ctx.fillStyle='#26251f';ctx.fillRect(0,0,512,128);ctx.fillStyle='#ead6aa';ctx.font='500 32px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,256,64);const map=new CanvasTexture(canvas);map.colorSpace=SRGBColorSpace;return map;},[label]);
 useEffect(()=>()=>texture.dispose(),[texture]);
 return <group position={item.position} rotation={[0,item.rotY,0]}>
 {clue?<><mesh material={m.metal}><boxGeometry args={[.6,.5,.09]}/></mesh><mesh position={[0,0,.06]}><boxGeometry args={[.52,.42,.03]}/><meshStandardMaterial color={highlighted?'#ead1a0':'#a58955'} metalness={.5} roughness={.4}/></mesh></>:<><mesh position={[0,-.5,0]} material={m.wood}><boxGeometry args={[puzzle?1.7:1.1,.9,puzzle?1.2:.9]}/></mesh><mesh position={[0,.03,0]} material={m.metal}><boxGeometry args={[puzzle?1.8:1.2,.1,puzzle?1.3:1]}/></mesh>{quiz?<><mesh position={[0,.43,-.22]} rotation={[-.2,0,0]} material={m.metal}><boxGeometry args={[.85,.65,.12]}/></mesh><mesh position={[0,.44,-.14]} rotation={[-.2,0,0]}><planeGeometry args={[.7,.5]}/><meshStandardMaterial color="#b6c1ac" emissive="#7a8e67" emissiveIntensity={highlighted?.8:.3}/></mesh></>:puzzle?Array.from({length:9},(_,i)=><mesh key={i} position={[(i%3-1)*.42,.12,(Math.floor(i/3)-1)*.3]}><boxGeometry args={[.39,.05,.27]}/><meshStandardMaterial color={i%2?'#ad9973':'#d1c4a8'}/></mesh>):<group position={[0,.27,0]}><mesh material={m.wood}><boxGeometry args={[.8,.42,.6]}/></mesh><mesh position={[0,0,.31]}><boxGeometry args={[.08,.16,.025]}/><meshStandardMaterial color="#c4a46d" metalness={.6} roughness={.35}/></mesh></group>}</>}
 <mesh position={[0,clue?0:quiz?.95:.55,clue?.09:.4]}><planeGeometry args={[clue?.5:1.5,clue?.125:.375]}/><meshBasicMaterial map={texture}/></mesh>
 </group>;
}
