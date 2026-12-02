'use client';
import {useEffect,useMemo,useRef,useState,type MutableRefObject} from 'react';
import {Map as MapIcon,Navigation,RotateCcw,ArrowUp, X} from 'lucide-react';
import {allRooms,worldItems,worldRooms} from './rooms';
import type {GiftContent} from './content';
import type {PlayerPose} from './controller';
import {mapPoint,navigationBearing,navigationWaypoint,type Destination} from './navigation';
const roomHints=[
 'Follow the clear centre aisle to the first memory gallery. Stop beside a frame to inspect it.',
 'Try the quiz console on the right. Brass clue 01 is on the left wall.',
 'The photo puzzle is on the right; the short film is on the left.',
 'Look for brass clue 02 on the left wall. The centre aisle stays clear.',
 'Brass clue 03 is on the right wall. A short film plays on the left.',
 'The keepsake box is on the right. Saved clues are in your paused collection.',
 'Your letter is on the desk to the left. No hearts or games are required.',
 'This is your optional bonus gallery. The doorway on the left leads back to the letter.'
];
function getDestination(goal:string,room:number,content:GiftContent,clues:string[],unlocked:boolean):Destination{
 let index=Math.min(6,room+1);let itemId:string|undefined;
 if(goal.startsWith('room-'))index=Math.min(unlocked?7:6,Math.max(0,Number(goal.slice(5))||0));
 else if(goal==='letter'||goal==='next'&&room>=6){index=6;itemId='final-letter';}
 else if(['quiz','puzzle','box'].includes(goal))itemId=goal;
 else if(goal==='clues')itemId=content.games?.clues?.find(c=>!clues.includes(c.id))?.id??(content.games?.box?'box':'next');
 const item=worldItems.find(i=>i.id===itemId);
 if(item){const r=allRooms.find(r=>r.id===item.roomId)!;return{x:item.position[0],z:item.position[2],room:r.index,name:item.kind==='clue'?`Memory clue ${item.id.split('-')[1]}`:item.id==='final-letter'?'Your letter':content.games?.[item.id as 'quiz'|'puzzle'|'box']?.title??item.caption};}
 const r=allRooms[index];return{x:r.center[0],z:r.center[2]+2.5,room:index,name:content.rooms[r.id]?.title??r.title};
}
type Props={pose:MutableRefObject<PlayerPose>;room:number;content:GiftContent;clues:string[];unlocked:boolean;expanded?:boolean;onOpen:()=>void;onClose:()=>void;onRecover:()=>void;onRecenter:()=>void;goal:string;onGoal:(goal:string)=>void;onVisitRoom?:(index:number)=>void};
export function GalleryMap({pose,room,content,clues,unlocked,expanded=false,onOpen,onClose,onRecover,onRecenter,goal,onGoal,onVisitRoom}:Props){
 const player=useRef<SVGGElement>(null),route=useRef<SVGPolylineElement>(null),distance=useRef<HTMLSpanElement>(null),bearing=useRef<SVGSVGElement>(null),close=useRef<HTMLButtonElement>(null);
 const target=useMemo(()=>getDestination(goal,room,content,clues,unlocked),[goal,room,content,clues,unlocked]);const point=mapPoint(target);
 const [showHint,setShowHint]=useState(true);
 useEffect(()=>{if(expanded)close.current?.focus();},[expanded]);
 useEffect(()=>{
  let frame=0,last=0;const update=(time:number)=>{
   if(time-last>=90){last=time;const p=pose.current,where=mapPoint(p),way=navigationWaypoint(p,target,room),next=mapPoint(way);
    player.current?.setAttribute('transform',`translate(${where.x} ${where.y}) rotate(${180+p.yaw*180/Math.PI})`);
    route.current?.setAttribute('points',`${where.x},${where.y} ${next.x},${next.y}`);
    if(distance.current)distance.current.textContent=`${Math.round(Math.hypot(target.x-p.x,target.z-p.z))} m`;
    if(bearing.current)bearing.current.style.transform=`rotate(${navigationBearing(p,way)}rad)`;
   }frame=requestAnimationFrame(update);
  };frame=requestAnimationFrame(update);return()=>cancelAnimationFrame(frame);
 },[pose,room,target]);
 const graphic=<svg className="gift-map-graphic" viewBox="0 0 164 210" role="img" aria-label="Gallery map: entrance, five memory rooms, letter and optional bonus room"><title>Follow the connected galleries. Q: quiz, P: puzzle, K: keepsake box, numbered dots: clues.</title>
  {worldRooms.slice(0,-1).map(r=><rect key={`hall-${r.id}`} x="40" y={29+r.index*28} width="14" height="7" className="gift-map-hall"/>)}
  <rect x="77" y="182" width="22" height="8" className="gift-map-hall"/>
  {allRooms.map(r=><g key={r.id}><rect x={r.index===7?99:17} y={r.index===7?176:8+r.index*28} width={r.index===7?50:60} height="21" rx="3" className={`gift-map-room ${room===r.index?'is-current':''} ${r.index===7&&!unlocked?'is-locked':''}`}/><text x={r.index===7?124:47} y={r.index===7?190:22+r.index*28} textAnchor="middle">{r.index===0?'START':r.index===6?'LETTER':r.index===7?(unlocked?'BONUS':'LOCKED'):`0${r.index}`}</text></g>)}
  {content.games&&<>{content.games.quiz&&<text x="68" y="49">Q</text>}{content.games.puzzle&&<text x="68" y="77">P</text>}{content.games.box&&<text x="68" y="161">K</text>}{content.games.clues?.length&&[1,3,4].map((r,i)=><g key={r}><circle cx={i===2?73:21} cy={18.5+r*28} r="3.7" className={`gift-map-clue ${clues.includes(['clue-one','clue-two','clue-three'][i])?'is-found':''}`}/><text x={i===2?73:21} y={20.5+r*28} textAnchor="middle" className="gift-map-clue-number">{i+1}</text></g>)}</>}
  {!onVisitRoom&&<polyline ref={route} fill="none" stroke="#70c4bd" strokeWidth="1.2" strokeDasharray="3 2"/>}
  {!onVisitRoom&&<circle cx={point.x} cy={point.y} r="4.5" fill="none" stroke="#edbd75" strokeWidth="1.5"/>}
  <g ref={player}><circle r="4" fill="#70ddd0" stroke="#152823" strokeWidth="1"/><path d="M 0 -9 L -3 -3 L 3 -3 Z" fill="#c7fff4"/></g>
 </svg>;
 const guidance=<div className="gift-map-guidance"><span className="gift-map-kicker">HEADING TO</span><strong>{target.name}</strong><div className="gift-map-distance"><ArrowUp ref={bearing} size={17} aria-hidden="true"/><span ref={distance}>…</span><span>along the gallery</span></div></div>;
 if(!expanded)return <aside className={`gift-minimap ${onVisitRoom?'gift-minimap-simple':''}`} aria-label="Your location and navigation"><button className="gift-minimap-open" onClick={onOpen} aria-label="Open map and hints"><MapIcon size={14}/>Map & hints<span>M</span></button>{graphic}{!onVisitRoom&&guidance}</aside>;
 if(onVisitRoom)return <section className="gift-navigation-dialog gift-room-picker" role="dialog" aria-modal="true" aria-labelledby="gift-navigation-title"><button ref={close} className="gift-close" onClick={onClose} aria-label="Close map and resume"><X size={20}/></button><p className="gift-kicker">YOUR LITTLE GALLERY</p><h2 id="gift-navigation-title">Choose a room.</h2><p className="gift-navigation-intro">Tap a room to visit it. Take your time; every game is optional.</p><div className="gift-navigation-grid"><div className="gift-navigation-diagram">{graphic}<p className="gift-map-legend">The teal arrow is you.</p></div><div><div className="gift-map-room-list">{allRooms.filter(r=>r.index<7||unlocked).map(r=><button key={r.id} aria-current={room===r.index?'location':undefined} onClick={()=>onVisitRoom(r.index)}><span>{r.index===0?'00':r.index===7?'+':`0${r.index}`}</span>{content.rooms[r.id]?.title??r.title}{room===r.index&&<small>YOU ARE HERE</small>}</button>)}</div><p className="gift-map-hint">{room===6?'Your letter is ready. Open it whenever you like.':content.games?roomHints[room]:'Tap a photo, or use Next room to continue.'}</p></div></div><footer className="gift-navigation-footer"><button className="gift-button" onClick={onClose}>Back to the gallery</button></footer></section>;
 return <section className="gift-navigation-dialog" role="dialog" aria-modal="true" aria-labelledby="gift-navigation-title"><button ref={close} className="gift-close" onClick={onClose} aria-label="Close map and resume"> <X size={20}/></button><p className="gift-kicker">NO WRONG TURNS</p><h2 id="gift-navigation-title">Find your way.</h2><p className="gift-navigation-intro">You are in {content.rooms[allRooms[room].id]?.title??allRooms[room].title}. Pick a destination; the arrow points along your route.</p><div className="gift-navigation-grid"><div className="gift-navigation-diagram">{graphic}{guidance}<p className="gift-map-legend">Q Quiz · P Photo puzzle · K Keepsake box<br/>1–3 Memory clues · teal arrow: you</p></div><div><label className="gift-map-select">Take me towards<select value={goal} onChange={e=>onGoal(e.target.value)}><option value="next">Next gallery</option><option value="letter">My letter</option>{content.games&&<>{content.games.quiz&&<option value="quiz">Quiz console</option>}{content.games.puzzle&&<option value="puzzle">Photo puzzle</option>}{content.games.clues?.length&&<option value="clues">Next missing clue</option>}{content.games.box&&<option value="box">Keepsake box</option>}</>}{allRooms.filter(r=>r.index<7||unlocked).map(r=><option key={r.id} value={`room-${r.index}`}>{r.index===0?'Entrance':content.rooms[r.id]?.title??r.title}</option>)}</select></label><button className="gift-map-hint-toggle" aria-expanded={showHint} onClick={()=>setShowHint(v=>!v)}> {showHint?'Hide':'Show'} a little hint</button>{showHint&&<p className="gift-map-hint">{content.games?roomHints[room]:room===6?roomHints[6]:'Follow the centre aisle between galleries. Walk close to a frame and press E or tap Look closer.'}</p>}<div className="gift-map-room-list">{allRooms.filter(r=>r.index<7||unlocked).map(r=><button key={r.id} aria-pressed={goal===`room-${r.index}`} onClick={()=>onGoal(`room-${r.index}`)}><span>{r.index===0?'00':r.index===7?'+':`0${r.index}`}</span>{content.rooms[r.id]?.title??r.title}{room===r.index&&<small>YOU ARE HERE</small>}</button>)}</div></div></div><footer className="gift-navigation-footer"><button className="gift-button" onClick={onClose}><Navigation size={16}/>Keep exploring</button><button onClick={onRecenter}><RotateCcw size={15}/>Recenter view</button><button onClick={onRecover}>Return to this room’s entrance</button><small>Letter always open. No scores, no hurry.</small></footer></section>;
}
