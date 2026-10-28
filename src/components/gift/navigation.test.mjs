import test from 'node:test';
import assert from 'node:assert/strict';
import {createInput,clearInput,lookStep,pointerLookDelta,discardStaleKeys} from './controller.ts';
import {mapPoint,navigationWaypoint,navigationBearing} from './navigation.ts';
import {safeRoomEntry,worldFloors,collisionForProgress} from './rooms.ts';
import {isWalkable,moveWithCollision} from './collision.ts';
test('look consumes finite bounded deltas and cannot flip the camera vertically',()=>{
 let look={yaw:0,pitch:0};for(let i=0;i<100;i++)look=lookStep(look,{yaw:1000,pitch:1000});
 assert.ok(look.yaw<=28.000001);assert.equal(look.pitch,1.12);
 assert.deepEqual(lookStep({yaw:0,pitch:0},{yaw:Infinity,pitch:NaN}),{yaw:0,pitch:0});
 assert.deepEqual(pointerLookDelta(5000,NaN),{yaw:-0,pitch:-0});
 assert.ok(pointerLookDelta(20,-10).yaw<0&&pointerLookDelta(20,-10).pitch>0);
});
test('input reset clears continuous movement without swallowing fresh post-resume input',()=>{
 const input=createInput();input.moveZ=-1;input.yaw=1;input.velocityX=3;clearInput(input);
 assert.equal(input.resetVersion,1);assert.equal(input.moveZ,0);assert.equal(input.velocityX,0);
 const keys=new Map([['KeyW',0],['KeyD',input.resetVersion]]);discardStaleKeys(keys,input.resetVersion);
 assert.deepEqual([...keys.keys()],['KeyD'],'A new keydown before the first resumed frame must survive; old held keys must not.');
});
test('main centre aisle is continuously walkable with zero hearts and games skipped',()=>{
 let position={x:0,z:3};const walls=collisionForProgress(false);
 for(let i=0;i<2000;i++)position=moveWithCollision(position,{x:0,z:-.05},worldFloors,walls);
 assert.ok(position.z < -96,'No plinth may obstruct the central inter-room route');
});
test('recovery positions are walkable and never unlock the bonus room',()=>{
 for(let i=0;i<8;i++){const p=safeRoomEntry(i,false);assert.ok(isWalkable(p,worldFloors,collisionForProgress(false)));assert.ok(p.x<6);}
 const bonus=safeRoomEntry(7,true);assert.ok(isWalkable(bonus,worldFloors,collisionForProgress(true)));assert.equal(bonus.x,16);
 assert.deepEqual(safeRoomEntry(NaN,false),safeRoomEntry(0,false));
});
test('navigation guides through central aisle and shared bonus doorway, bearing respects facing',()=>{
 const pose={x:4,z:-14,yaw:0,pitch:0},target={x:3.6,z:-30,room:2,name:'Puzzle'};
 assert.deepEqual(navigationWaypoint(pose,target,1),{x:0,z:-14});
 assert.deepEqual(navigationWaypoint({...pose,x:0},target,1),{x:0,z:-30});
 assert.deepEqual(navigationWaypoint({...pose,x:16,z:-96},target,7),{x:7.5,z:-96});
 assert.equal(navigationBearing({x:0,z:0,yaw:0,pitch:0},{x:0,z:-1}),0);
 assert.equal(navigationBearing({x:0,z:0,yaw:0,pitch:0},{x:1,z:0}),Math.PI/2);
 assert.deepEqual(mapPoint({x:0,z:-16}),{x:47,y:46.5});
});
