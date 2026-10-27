'use client';

import {useMemo,useRef,useEffect} from 'react';
import {useFrame} from '@react-three/fiber';
import {Shape,ExtrudeGeometry,Object3D,type InstancedMesh} from 'three';
import {allHearts} from './rooms';

export function Collectibles({collected}:{collected:string[]}){
  const mesh=useRef<InstancedMesh>(null);
  const dummy=useMemo(()=>new Object3D(),[]);
  const geometry=useMemo(()=>{
    const s=new Shape();s.moveTo(0,-.5);s.bezierCurveTo(-.8,0,-.7,.7,-.3,.7);s.bezierCurveTo(-.1,.7,0,.5,0,.4);s.bezierCurveTo(0,.5,.1,.7,.3,.7);s.bezierCurveTo(.7,.7,.8,0,0,-.5);
    return new ExtrudeGeometry(s,{depth:.18,bevelEnabled:false,curveSegments:5});
  },[]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  const taken=useMemo(()=>new Set(collected),[collected]);
  useFrame(({clock})=>{
    if(!mesh.current)return;
    allHearts.forEach((heart,i)=>{
      dummy.position.set(heart.position[0],heart.position[1]+Math.sin(clock.elapsedTime*2+i)*.08,heart.position[2]);
      dummy.rotation.set(0,clock.elapsedTime*.6+i,0);dummy.scale.setScalar(taken.has(heart.id)?0:.28);dummy.updateMatrix();
      mesh.current!.setMatrixAt(i,dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate=true;
  });
  return <instancedMesh ref={mesh} args={[geometry,undefined,allHearts.length]} frustumCulled={false}><meshStandardMaterial color="#ef7a8f" emissive="#ae4b65" emissiveIntensity={.22} flatShading/></instancedMesh>;
}
