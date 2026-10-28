import test from 'node:test';
import assert from 'node:assert/strict';
import {worldItems,worldRooms,worldFloors,worldColliders,allHearts,activeVideoIds,currentRoomIndex,collisionForProgress,bonusIsUnlocked} from './rooms.ts';
import {moveWithCollision,isWalkable} from './collision.ts';

test('every gallery object has a globally unique interaction and React key ID',()=>{
 const ids=worldItems.map(item=>item.id);
 assert.equal(new Set(ids).size,ids.length);
 for(const room of worldRooms)assert.equal(new Set(room.items.map(item=>item.id)).size,room.items.length,room.id);
 assert.equal(worldRooms.find(room=>room.id==='looking-ahead').items.filter(item=>item.kind==='photo').length,3);
});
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
  assert.deepEqual(activeVideoIds(-3,-32,false),[]);
  assert.equal(activeVideoIds(-3,-32,true).length,1);
  assert.equal(activeVideoIds(100,100,true).length,0);
  for(let z=0;z>-110;z--)assert.ok(activeVideoIds(0,z,true).length<=2);
});
test('all hearts unlock bonus door, without gating the zero-heart letter route',()=>{
  assert.equal(bonusIsUnlocked(new Set()),false);
  const all=new Set(allHearts.map(h=>h.id));assert.equal(bonusIsUnlocked(all),true);
  all.delete(allHearts[0].id);assert.equal(bonusIsUnlocked(all),false);
  const blocked=moveWithCollision({x:5,z:-96},{x:8,z:0},worldFloors,collisionForProgress(false));
  const open=moveWithCollision({x:5,z:-96},{x:8,z:0},worldFloors,collisionForProgress(true));
  assert.ok(blocked.x<6);assert.ok(open.x>12);
});

test('moving discovery painting stays clear of the video, including its opened ornament',()=>{
 const painting=worldItems.find(item=>item.id==='moving-painting');const video=worldItems.find(item=>item.id==='adventures-video');
 assert.ok(painting&&video);assert.ok(Math.abs(painting.position[2]-video.position[2])>1.4+.6+.4,'Video half-width + painting swing/ornament clearance must not overlap on the wall');
});
