import test from 'node:test';
import assert from 'node:assert/strict';
import {worldRooms,worldFloors,worldColliders,allHearts,activeVideoIds,currentRoomIndex} from './rooms.ts';
import {moveWithCollision,isWalkable} from './collision.ts';
test('entrance, five memories and letter room form a continuous zero-heart route',()=>{
  assert.equal(worldRooms.length,7);assert.equal(worldRooms.at(-1).id,'letter');
  let p={x:1,z:3};
  for(let i=0;i<1000;i++)p=moveWithCollision(p,{x:0,z:-.1},worldFloors,worldColliders);
  assert.ok(p.z<-96);assert.ok(isWalkable(p,worldFloors,worldColliders));
});
test('room lookup stays in bounds and hearts have twenty unique IDs',()=>{
  assert.equal(currentRoomIndex(500),0);assert.equal(currentRoomIndex(-1000),6);
  assert.equal(allHearts.length,20);assert.equal(new Set(allHearts.map(h=>h.id)).size,20);
});
test('video scheduler only plays nearby videos while exploring',()=>{
  assert.deepEqual(activeVideoIds(0,-37.6,false),[]);
  assert.equal(activeVideoIds(0,-37.6,true).length,1);
  assert.equal(activeVideoIds(100,100,true).length,0);
  for(let z=0;z>-110;z--)assert.ok(activeVideoIds(0,z,true).length<=2);
});
