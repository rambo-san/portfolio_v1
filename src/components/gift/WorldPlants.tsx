'use client';

import {useLayoutEffect,useMemo,useRef} from 'react';
import {Object3D,Color,type InstancedMesh} from 'three';
import {allRooms} from './rooms';

export function WorldPlants(){
  const pots=useRef<InstancedMesh>(null),leaves=useRef<InstancedMesh>(null);
  const placements=useMemo(()=>allRooms.flatMap(room=>[-1,1].map(side=>[room.center[0]+side*4.8,room.center[2]-4.8])),[]);
  useLayoutEffect(()=>{
    const dummy=new Object3D();
    placements.forEach(([x,z],i)=>{
      dummy.position.set(x,.25,z);dummy.scale.set(1,1,1);dummy.updateMatrix();pots.current?.setMatrixAt(i,dummy.matrix);
      dummy.position.set(x,.9,z);dummy.scale.setScalar(.6);dummy.updateMatrix();leaves.current?.setMatrixAt(i*2,dummy.matrix);leaves.current?.setColorAt(i*2,new Color('#83b89d'));
      dummy.position.set(x+.15,1.3,z);dummy.scale.setScalar(.35);dummy.updateMatrix();leaves.current?.setMatrixAt(i*2+1,dummy.matrix);leaves.current?.setColorAt(i*2+1,new Color('#4f896f'));
    });
    if(pots.current)pots.current.instanceMatrix.needsUpdate=true;
    if(leaves.current){leaves.current.instanceMatrix.needsUpdate=true;if(leaves.current.instanceColor)leaves.current.instanceColor.needsUpdate=true;}
  },[placements]);
  return <>
    <instancedMesh ref={pots} args={[undefined,undefined,placements.length]} frustumCulled={false}><cylinderGeometry args={[.32,.23,.5,7]}/><meshStandardMaterial color="#d7a47e" flatShading/></instancedMesh>
    <instancedMesh ref={leaves} args={[undefined,undefined,placements.length*2]} frustumCulled={false}><icosahedronGeometry args={[1,0]}/><meshStandardMaterial flatShading/></instancedMesh>
  </>;
}
