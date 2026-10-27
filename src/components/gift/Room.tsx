'use client';

import { useLoader } from '@react-three/fiber';
import { TextureLoader, SRGBColorSpace } from 'three';
import { firstRoom } from './rooms';

function Plant({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <mesh position={[0, .25, 0]}><cylinderGeometry args={[.35, .26, .5, 7]} /><meshStandardMaterial color="#d88d70" flatShading /></mesh>
    {[[-.18,.8,0],[.15,1.1,.05],[0,.7,.18]].map((p,i) => <mesh key={i} position={p as [number,number,number]} rotation={[0,0,i-.7]}>
      <icosahedronGeometry args={[.38,0]} /><meshStandardMaterial color={i === 1 ? '#4f896f' : '#83b89d'} flatShading />
    </mesh>)}
  </group>;
}

export function Room({ highlighted }: { highlighted: boolean }) {
  const texture = useLoader(TextureLoader, firstRoom.item.src);
  texture.colorSpace = SRGBColorSpace;
  return <group>
    {firstRoom.floors.map((f,i) => <mesh key={`floor-${i}`} position={[(f.minX+f.maxX)/2,-.12,(f.minZ+f.maxZ)/2]}>
      <boxGeometry args={[f.maxX-f.minX,.24,f.maxZ-f.minZ]} /><meshStandardMaterial color={i ? '#c8e6d0' : firstRoom.theme.floor} />
    </mesh>)}
    {firstRoom.walls.map((w,i) => <mesh key={`wall-${i}`} position={[(w.minX+w.maxX)/2,2,(w.minZ+w.maxZ)/2]}>
      <boxGeometry args={[w.maxX-w.minX,4,w.maxZ-w.minZ]} /><meshStandardMaterial color={i === 2 ? '#e2d3ee' : firstRoom.theme.wall} />
    </mesh>)}
    {/* The lintel leaves the same doorway gap used by collision. */}
    <mesh position={[0,3.55,-6.125]}><boxGeometry args={[2.8,.9,.25]} /><meshStandardMaterial color={firstRoom.theme.wall} /></mesh>
    <mesh position={[0,1.55,-8.94]}><boxGeometry args={[2.8,3.1,.12]} /><meshStandardMaterial color="#a6cfb4" /></mesh>
    {/* Flat graphic rug and path, intentionally no shadow maps. */}
    <mesh position={[0,.014,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[2.1,48]} /><meshStandardMaterial color="#edc9a5" /></mesh>
    <mesh position={[0,.02,0]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[1.92,1.96,48]} /><meshStandardMaterial color="#fff6e8" /></mesh>
    <mesh position={[0,.52,-2.5]}><boxGeometry args={[1.24,1.04,1.24]} /><meshStandardMaterial color="#f4dbbf" /></mesh>
    <mesh position={[0,1.08,-2.5]}><boxGeometry args={[1.4,.12,1.4]} /><meshStandardMaterial color="#fff6e8" /></mesh>
    <mesh position={[0,1.75,-2.5]} rotation={[0,0,-.14]}>
      <torusGeometry args={[.44,.16,6,20]} /><meshStandardMaterial color={highlighted ? '#ffc56e' : '#f16d65'} emissive={highlighted ? '#ffb85e' : '#000000'} emissiveIntensity={.25} flatShading />
    </mesh>
    <mesh position={[0,1.77,-2.5]}><icosahedronGeometry args={[.22,0]} /><meshStandardMaterial color="#ffe799" flatShading /></mesh>
    {[-1,1].map(side => <group key={side} position={[side*3.45,2.12,-5.83]}>
      <mesh><boxGeometry args={[1.9,2.35,.16]} /><meshStandardMaterial color="#fff6e8" /></mesh>
      <mesh position={[0,0,.091]}><planeGeometry args={[1.66,2.075]} /><meshBasicMaterial map={texture} /></mesh>
    </group>)}
    <group position={[-5.8,2.25,0]} rotation={[0,Math.PI/2,0]}>
      <mesh><cylinderGeometry args={[1.1,1.1,.12,40]} /><meshStandardMaterial color="#fff6e8" /></mesh>
      <mesh rotation={[Math.PI/2,0,0]} position={[0,0,.13]}><circleGeometry args={[.95,40]} /><meshBasicMaterial color="#e7ad87" /></mesh>
    </group>
    <Plant position={[-4.7,0,-4.7]} /><Plant position={[4.7,0,-4.7]} />
    {[0,1,2,3,4].map(i => <mesh key={i} position={[2.8+i*.27, .03, 3.8]} rotation={[-Math.PI/2,0,0]}>
      <circleGeometry args={[.06,12]} /><meshBasicMaterial color="#c39c82" />
    </mesh>)}
  </group>;
}
