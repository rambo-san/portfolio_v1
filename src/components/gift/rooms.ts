import type {GiftGames} from './content';
import type {RectXZ} from './collision';

export type Vec3 = [number, number, number];
export type GiftRoom = {
  id: string;
  title: string;
  theme: { wall: string; floor: string; accent: string };
  spawn: Vec3;
  floors: RectXZ[];
  walls: RectXZ[];
  obstacles: RectXZ[];
  item: { id: string; position: Vec3; src: string; caption: string };
};

export const firstRoom: GiftRoom = {
  id: 'the-little-beginning',
  title: 'The little beginning',
  theme: { wall: '#c9b6ed', floor: '#fff0d9', accent: '#f16d65' },
  spawn: [0, 1.65, 3],
  floors: [
    { minX: -6, maxX: 6, minZ: -6, maxZ: 6 },
    { minX: -1.4, maxX: 1.4, minZ: -9, maxZ: -6 },
  ],
  walls: [
    { minX: -6.25, maxX: -6, minZ: -6.25, maxZ: 6.25 },
    { minX: 6, maxX: 6.25, minZ: -6.25, maxZ: 6.25 },
    { minX: -6, maxX: 6, minZ: 6, maxZ: 6.25 },
    { minX: -6, maxX: -1.4, minZ: -6.25, maxZ: -6 },
    { minX: 1.4, maxX: 6, minZ: -6.25, maxZ: -6 },
  ],
  obstacles: [{ minX: -.62, maxX: .62, minZ: -3.12, maxZ: -1.88 }],
  item: {
    id: 'placeholder-memory', position: [0, 1.5, -2.5],
    src: '/resource/gift/1.webp',
    caption: 'A memory we keep.',
  },
};

export const roomColliders = [...firstRoom.walls, ...firstRoom.obstacles];

export type WorldItem = {
  id:string; roomId:string; kind:'photo'|'video'|'letter'|'egg'|'door'|'bonus'|'game'|'clue';
  position:Vec3; rotY:number; src:string; caption:string;
};
export type WorldRoom = GiftRoom & {
  index:number;center:Vec3;dateLabel:string;style:'wall'|'string'|'pedestal'|'cinema'|'cluster'|'letter';
  items:WorldItem[];hearts:{id:string;position:Vec3}[];
};
const specs=[
  ['welcome','The little beginning','Step inside','#c9b6ed','pedestal'],
  ['beginning','Where it started','First chapter','#e8c4b8','wall'],
  ['adventures','Our little adventures','On the road together','#b6d9cb','string'],
  ['favourite-days','The days we keep','Favourite moments','#c6d4ed','pedestal'],
  ['everyday-magic','Everyday magic','Little moments','#e9c6d9','cinema'],
  ['looking-ahead','More of this, please','Looking ahead','#e9d59e','cluster'],
  ['letter','Just for you','The best part is still ahead','#c3c8e8','letter'],
] as const;

const photoOffsets=[0,2,4,6,8,10,13];
export const worldRooms:WorldRoom[]=specs.map(([id,title,dateLabel,wall,style],index)=>{
  const z=-16*index;
  const localWalls:RectXZ[]=[
    {minX:-6.25,maxX:-6,minZ:z-6.25,maxZ:z+6.25},
    {minX:6,maxX:6.25,minZ:z-6.25,maxZ:z+6.25},
  ];
  for(const front of [-1,1]){
    const wallZ=z+front*6;
    const closed=(index===0&&front===1)||(index===specs.length-1&&front===-1);
    if(closed)localWalls.push({minX:-6,maxX:6,minZ:wallZ-.12,maxZ:wallZ+.12});
    else localWalls.push({minX:-6,maxX:-1.4,minZ:wallZ-.12,maxZ:wallZ+.12},{minX:1.4,maxX:6,minZ:wallZ-.12,maxZ:wallZ+.12});
  }
  const positions:Vec3[]=style==='pedestal'?[[-2.5,1.6,z-2.5],[3.5,2,z-3]]:style==='cluster'?[[-2.1,2.9,z-2.5],[0,3,z-3],[2.1,2.8,z-2.5]]:[[-3.3,2,z-(style==='wall'||style==='cinema'?5.74:4.8)],[3.3,2,z-(style==='wall'||style==='cinema'?5.74:4.8)]];
  const items:WorldItem[]=style==='letter'?[{id:'final-letter',roomId:id,kind:'letter',position:[-2.5,1.2,z-2.5],rotY:0,src:'',caption:'A letter, just for you'}]:positions.map((position,i)=>({id:`${id}-${i===0?'photo':i===1?'extra':`extra-${i}`}`,roomId:id,kind:'photo',position,rotY:0,src:`/resource/gift/${photoOffsets[index]+i+1}.webp`,caption:'A moment worth keeping.'}));
  if(style==='cinema'||style==='string')items.push({id:`${id}-video`,roomId:id,kind:'video',position:[-5.7,2,z],rotY:Math.PI/2,src:style==='cinema'?'/resource/gift/vid2.mp4':'/resource/gift/vid.mp4',caption:'A little moment in motion.'});
  const hearts=Array.from({length:index===0?2:index===6?3:3},(_,i)=>({id:`${id}-heart-${i}`,position:[i%2===0?-3:3,1.1,z+(i===2?-3:2-i*3)] as Vec3}));
  return {...firstRoom,id,title,theme:{wall,floor:index%2?'#fff2df':'#f4e9d6',accent:index%2?'#cc7268':'#729e88'},index,center:[0,0,z],dateLabel,style,
    walls:localWalls,floors:[{minX:-6,maxX:6,minZ:z-6,maxZ:z+6}],
    obstacles:[...(style==='pedestal'?positions.map(p=>({minX:p[0]-.94,maxX:p[0]+.94,minZ:p[2]-.65,maxZ:p[2]+.65})):style==='letter'?[{minX:-3.2,maxX:-1.8,minZ:z-3.15,maxZ:z-1.85}]:style==='wall'||style==='cinema'?positions.map(p=>({minX:p[0]-.94,maxX:p[0]+.94,minZ:p[2]-.14,maxZ:p[2]+.17})):[]),...items.filter(i=>i.kind==='video').map(i=>({minX:i.position[0]-.14,maxX:i.position[0]+.18,minZ:i.position[2]-1.4,maxZ:i.position[2]+1.4}))],
    items,hearts,item:{...firstRoom.item,id:items[0].id,position:items[0].position,src:items[0].src,caption:items[0].caption}};
});
export const hallFloors:RectXZ[]=worldRooms.slice(0,-1).map(room=>({minX:-1.4,maxX:1.4,minZ:room.center[2]-10,maxZ:room.center[2]-6}));
export const hallWalls:RectXZ[]=hallFloors.flatMap(f=>[
  {minX:-1.65,maxX:-1.4,minZ:f.minZ,maxZ:f.maxZ},
  {minX:1.4,maxX:1.65,minZ:f.minZ,maxZ:f.maxZ},
]);
export const worldFloors=[...worldRooms.flatMap(r=>r.floors),...hallFloors];
export const worldColliders=[...worldRooms.flatMap(r=>[...r.walls,...r.obstacles]),...hallWalls,...worldRooms.filter(r=>r.index>0&&r.index<6).map(r=>({minX:-4.75,maxX:-2.65,minZ:r.center[2]+2.6,maxZ:r.center[2]+3.4}))];
export const worldItems=worldRooms.flatMap(r=>r.items);
export const allHearts=worldRooms.flatMap(r=>r.hearts);
export function currentRoomIndex(z:number){return Math.max(0,Math.min(worldRooms.length-1,Math.round(-z/16)));}
export function nearbyItem(x:number,z:number,yaw:number,pitch:number):WorldItem|null{
  if(Math.abs(pitch)>.85)return null;
  let best:WorldItem|null=null,distance=2.5;
  for(const item of worldItems){
    const dx=item.position[0]-x,dz=item.position[2]-z,d=Math.hypot(dx,dz);
    if(d<distance&&d>.01&&(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/d>.55){best=item;distance=d;}
  }
  return best;
}
export function activeVideoIds(x:number,z:number,playing:boolean){
  if(!playing)return [];
  return worldItems.filter(i=>i.kind==='video').map(i=>({id:i.id,d:Math.hypot(i.position[0]-x,i.position[2]-z)})).filter(i=>i.d<4.5).sort((a,b)=>a.d-b.d).slice(0,2).map(i=>i.id);
}

// Optional discoveries never alter the main chronological route.
const secretItems:WorldItem[]=[
  {id:'moving-painting',roomId:'adventures',kind:'egg',position:[-5.72,1.8,-35.5],rotY:Math.PI/2,src:'',caption:'Some of the best things are hiding in plain sight. Keep an eye out for little hearts.'},
  {id:'hidden-plaque',roomId:'looking-ahead',kind:'egg',position:[5.72,1.2,-78],rotY:-Math.PI/2,src:'',caption:'Twenty little hearts. One extra room. The letter is yours either way.'},
  {id:'bonus-door',roomId:'letter',kind:'door',position:[5.9,1.5,-96],rotY:-Math.PI/2,src:'',caption:'An extra little surprise, for the curious.'},
];
for(const item of secretItems){worldRooms.find(r=>r.id===item.roomId)?.items.push(item);worldItems.push(item);}
const letterRightWall=worldRooms[6].walls[1];
const splitRight=[{...letterRightWall,maxZ:-97.4},{...letterRightWall,minZ:-94.6}];
worldRooms[6].walls.splice(1,1,...splitRight);
worldColliders.splice(worldColliders.indexOf(letterRightWall),1,...splitRight);
export const bonusDoor:RectXZ={minX:6,maxX:6.25,minZ:-97.4,maxZ:-94.6};
const bonusWalls:RectXZ[]=[
  {minX:10,maxX:10.25,minZ:-102,maxZ:-97.4},{minX:10,maxX:10.25,minZ:-94.6,maxZ:-90},
  {minX:21.75,maxX:22,minZ:-102,maxZ:-90},{minX:10,maxX:22,minZ:-102,maxZ:-101.75},{minX:10,maxX:22,minZ:-90.25,maxZ:-90},
];
export const bonusRoom:WorldRoom={...worldRooms[6],id:'bonus',index:7,title:'A little extra',dateLabel:'For the wonderfully curious',center:[16,0,-96],style:'letter',theme:{wall:'#e4bfaa',floor:'#fff0dc',accent:'#aa87b1'},walls:bonusWalls,floors:[{minX:10,maxX:22,minZ:-102,maxZ:-90}],obstacles:[],hearts:[],
  items:[{id:'bonus-message',roomId:'bonus',kind:'bonus',position:[16,1.2,-98.5],rotY:0,src:'',caption:'You found the extra little surprise.'}]};
worldItems.push(...bonusRoom.items);
worldFloors.push(...bonusRoom.floors,{minX:6,maxX:10,minZ:-97.4,maxZ:-94.6});
worldColliders.push(...bonusWalls,{minX:6,maxX:10,minZ:-97.65,maxZ:-97.4},{minX:6,maxX:10,minZ:-94.6,maxZ:-94.35});
export const allRooms=[...worldRooms,bonusRoom];
const lockedColliders=[...worldColliders,bonusDoor];
const gameColliders=new Map<string,RectXZ>();
export function collisionForProgress(unlocked:boolean,games?:GiftGames){
  const base=unlocked?worldColliders:lockedColliders;
  if(!games)return base;
  const inactive=new Set<RectXZ>();
  for(const [id,collider] of gameColliders){
    if(id==='quiz'&&!games.quiz)inactive.add(collider);
    else if(id==='puzzle'&&!games.puzzle)inactive.add(collider);
    else if(id==='box'&&!games.box)inactive.add(collider);
  }
  return inactive.size?base.filter(c=>!inactive.has(c)):base;
}
export function bonusIsUnlocked(collected:ReadonlySet<string>){return allHearts.every(h=>collected.has(h.id));}

// Optional activities live beside the chronological route, never across a doorway.
export const gameItems:WorldItem[]=[
 {id:'quiz',roomId:'beginning',kind:'game',position:[3.6,1,-14],rotY:0,src:'',caption:'A question of us · optional quiz'},
 {id:'puzzle',roomId:'adventures',kind:'game',position:[3.6,1,-30],rotY:0,src:'',caption:'Piece by piece · optional photo puzzle'},
 {id:'box',roomId:'looking-ahead',kind:'game',position:[3.6,1,-78],rotY:0,src:'',caption:'The little keepsake box · optional mystery'},
 {id:'clue-one',roomId:'beginning',kind:'clue',position:[-5.72,1.5,-17],rotY:Math.PI/2,src:'',caption:'01 · A memory clue'},
 {id:'clue-two',roomId:'favourite-days',kind:'clue',position:[-5.72,1.5,-49],rotY:Math.PI/2,src:'',caption:'02 · A memory clue'},
 {id:'clue-three',roomId:'everyday-magic',kind:'clue',position:[5.72,1.5,-65],rotY:-Math.PI/2,src:'',caption:'03 · A memory clue'},
];
for(const item of gameItems){worldItems.push(item);worldRooms.find(r=>r.id===item.roomId)?.items.push(item);if(item.kind==='game'){const [x,,z]=item.position;const collider={minX:x-.95,maxX:x+.95,minZ:z-.7,maxZ:z+.7};gameColliders.set(item.id,collider);worldColliders.push(collider);lockedColliders.push(collider);}}

export function safeRoomEntry(index:number,unlocked:boolean){
 const safeIndex=Math.max(0,Math.min(unlocked?7:6,Math.floor(Number.isFinite(index)?index:0)));
 const room=allRooms[safeIndex];return{x:room.center[0],z:room.center[2]+3.5,yaw:0};
}
