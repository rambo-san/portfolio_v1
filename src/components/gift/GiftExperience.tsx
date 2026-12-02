'use client';

import { lazy, Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { clearInput, createInput, pointerLookDelta,type PlayerPose,type ExperienceMode } from './controller';
import { createFootsteps } from './audio';
import { worldItems,worldRooms,allRooms,allHearts,bonusIsUnlocked,safeRoomEntry,type WorldItem } from './rooms';
import {newGameSession,type GameSession} from './game-state';
import type {GameViewId} from './GameViewer';
import {GalleryMap} from './GalleryMap';
import { TouchControls } from './TouchControls';
import { GiftLoading } from './GiftLoading';
import { GiftErrorBoundary } from './GiftErrorBoundary';
import { demoContent, isGameItemActive, type GiftContent } from './content';
import type { PrivateMediaStore } from './private-media';

const GiftScene = dynamic(() => import('./GiftScene'), { ssr: false });
const MemoryViewer=dynamic(()=>import('./MemoryViewer').then(m=>m.MemoryViewer),{ssr:false});
const GameViewer=lazy(()=>import('./GameViewer').then(m=>({default:m.GameViewer})));
const LetterViewer=dynamic(()=>import('./LetterViewer').then(m=>m.LetterViewer),{ssr:false});

const touchSnapshot=()=>matchMedia('(pointer: coarse)').matches;
const serverTouchSnapshot=()=>false;
const subscribeTouch=(listener:()=>void)=>{
  const query=matchMedia('(pointer: coarse)');query.addEventListener('change',listener);
  return ()=>query.removeEventListener('change',listener);
};

export function GiftExperience({content=demoContent,media,demo=false}:{content?:GiftContent;media?:PrivateMediaStore;demo?:boolean}) {
  const [gameState,setGameState]=useState<GameSession>(newGameSession);
  const [gameView,setGameView]=useState<GameViewId|null>(null);
  const [mode,setMode] = useState<ExperienceMode>('loading');
  const modeRef = useRef<ExperienceMode>('loading');
  const input = useRef(createInput());
  const pose=useRef<PlayerPose>({x:0,z:3,yaw:0,pitch:0});
  const [mapOpen,setMapOpen]=useState(false);
  const [hintsOpen,setHintsOpen]=useState(false);
  const [navigationGoal,setNavigationGoal]=useState('next');
  const surface = useRef<HTMLElement>(null);
  const primaryButton = useRef<HTMLButtonElement>(null);
  const audio = useRef(createFootsteps());
  const ignoreClickUntil = useRef(0);
  const mouseDrag = useRef<{id:number;x:number;y:number;travel:number;element:HTMLCanvasElement}|null>(null);
  const nearRef = useRef<WorldItem|null>(null);
  const [near,setNear] = useState(false);
  const [nearId,setNearId]=useState<string|null>(null);
  const [inspecting,setInspecting]=useState<WorldItem|null>(null);
  const [currentRoom,setCurrentRoom]=useState(0);
  const [loadedRooms,setLoadedRooms]=useState([0,1]);
  const [collected,setCollected]=useState<string[]>([]);
  const collectedRef=useRef(new Set<string>());
  const [discovered,setDiscovered]=useState<string[]>([]);
  const [pickup,setPickup]=useState(0);
  const [musicOn,setMusicOn]=useState(true);
  const [musicUrl,setMusicUrl]=useState('');
  const backgroundAudio=useRef<HTMLAudioElement>(null);
  const unlocked=bonusIsUnlocked(new Set(collected));
  const [muted,setMuted] = useState(false);

  const dragLook=true;
  const [walking,setWalking]=useState(true);
  const prefersTouch=useSyncExternalStore(subscribeTouch,touchSnapshot,serverTouchSnapshot);
  const [forcedTouch,setForcedTouch]=useState<boolean|null>(null);
  const touchMode=forcedTouch??prefersTouch;
  const [progress,setProgress]=useState({loaded:0,total:0});
  const [canRender,setCanRender]=useState(false);
  const [generation,setGeneration]=useState(0);
  const [errorMessage,setErrorMessage]=useState('The 3D view was interrupted. Try again to reopen your world.');

  const transition = useCallback((next: ExperienceMode) => {
    const drag=mouseDrag.current;mouseDrag.current=null;
    if(drag&&drag.element.hasPointerCapture(drag.id))drag.element.releasePointerCapture(drag.id);
    clearInput(input.current);
    modeRef.current = next; setMode(next);
  },[]);
  const openMap=useCallback(()=>{setHintsOpen(false);setMapOpen(true);transition('paused');document.exitPointerLock?.();},[transition]);
  const openHints=useCallback(()=>{setMapOpen(false);setHintsOpen(true);transition('paused');},[transition]);
  const onReady = useCallback(() => { if (modeRef.current === 'loading') transition('entering'); },[transition]);
  const onNear = useCallback((id:string|null) => {const item=worldItems.find(item=>item.id===id)??null;const available=item&&(!['game','clue'].includes(item.kind)||isGameItemActive(item.id,item.kind,content.games));nearRef.current=available?item:null;setNear(Boolean(available));setNearId(available?id:null);},[content.games]);
  const onRoom=useCallback((index:number)=>{setCurrentRoom(index);setLoadedRooms(previous=>[...new Set([...previous,index,...(index+1<worldRooms.length?[index+1]:[])])]);},[]);
  const onCollect=useCallback((id:string)=>{
    if(collectedRef.current.has(id))return;
    collectedRef.current.add(id);setCollected([...collectedRef.current]);setPickup(value=>value+1);audio.current.pickup();
  },[]);
  const onLetterComplete=useCallback(()=>audio.current.celebrate(),[]);
  const onStep = useCallback(() => audio.current.step(),[]);
  const onContextLost = useCallback(() => {
    transition('error'); document.exitPointerLock?.();
  },[transition]);
  const onProgress=useCallback((value:{loaded:number;total:number})=>setProgress(value),[]);
  useEffect(()=>{
    if(!media||!content.musicPath)return;
    let active=true;void media.resolve(content.musicPath).then(url=>{if(active)setMusicUrl(url);}).catch(()=>{});
    return()=>{active=false;};
  },[media,content.musicPath]);
  useEffect(()=>{
    audio.current.music(musicOn&&!musicUrl&&(mode==='playing'||mode==='inspecting'));
    if(backgroundAudio.current){backgroundAudio.current.muted=muted;if(!musicOn||mode==='paused'||mode==='error')backgroundAudio.current.pause();}
  },[musicOn,musicUrl,mode,muted]);
  useEffect(()=>{
    const element=backgroundAudio.current;
    return()=>{if(element){element.pause();element.removeAttribute('src');element.load();}};
  },[musicUrl]);
  const onCapability=useCallback((supported:boolean)=>{
    setCanRender(supported);
    if(!supported){setErrorMessage('This browser could not start WebGL 2. Try another browser or enable graphics acceleration, then retry.');transition('error');}
  },[transition]);

  useEffect(()=>{
    const canvas=document.createElement('canvas');
    let context:WebGL2RenderingContext|null=null;
    try{context=canvas.getContext('webgl2');}catch{/* Display the supported recovery UI below. */}
    onCapability(Boolean(context));
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  },[generation,onCapability]);

  async function retry() {
    document.exitPointerLock?.();
    setCanRender(false);setNear(false);nearRef.current=null;setNearId(null);setCurrentRoom(0);setLoadedRooms([0,1]);setProgress({loaded:0,total:0});
    try {
      const scene=await import('./GiftScene');scene.clearFailedAssets(media?.cachedUrls());media?.resetCache();
      setErrorMessage('The 3D view was interrupted. Try again to reopen your world.');
      transition('loading');setGeneration(value=>value+1);
    } catch {setErrorMessage('The world could not download. Check your connection and refresh this page.');}
  }
  const openItem=useCallback((id:string)=>{
    if(modeRef.current!=='playing'||performance.now()<ignoreClickUntil.current)return;
    const item=worldItems.find(item=>item.id===id);
    if(!item||item.roomId!==allRooms[currentRoom].id||(['game','clue'].includes(item.kind)&&!isGameItemActive(item.id,item.kind,content.games)))return;
    if(item.kind==='game'||item.kind==='clue'){setGameView(item.id as GameViewId);setInspecting(null);}else{setGameView(null);setInspecting(item);}
    if(item.kind==='egg')setDiscovered(previous=>[...new Set([...previous,item.id])]);
    transition('inspecting');document.exitPointerLock?.();
  },[currentRoom,content.games,transition]);
  const openItemRef=useRef(openItem);
  useEffect(()=>{openItemRef.current=openItem;},[openItem]);
  const inspect=useCallback(()=>{if(nearRef.current)openItemRef.current(nearRef.current.id);},[]);
  function visitRoom(index:number){
    const entry=safeRoomEntry(index,unlocked);const roomIndex=Math.max(0,Math.min(unlocked?7:6,index));
    const exhibit=allRooms[roomIndex].items.find(item=>['photo','letter','bonus'].includes(item.kind));
    if(!walking&&exhibit)entry.yaw=Math.atan2(entry.x-exhibit.position[0],entry.z-exhibit.position[2]);
    clearInput(input.current);input.current.relocate=entry;
    setNear(false);setNearId(null);nearRef.current=null;setInspecting(null);setGameView(null);setMapOpen(false);
    onRoom(roomIndex);enter();
  }
  const roomItems=allRooms[currentRoom].items.filter(item=>!['egg','door'].includes(item.kind)&&(!['game','clue'].includes(item.kind)||isGameItemActive(item.id,item.kind,content.games)));
  const pause = useCallback(() => {
    if (modeRef.current !== 'playing') return;
    transition('paused'); document.exitPointerLock?.();
  },[transition]);

  function enter() {
    ignoreClickUntil.current=performance.now()+200;setHintsOpen(false);setMapOpen(false);document.exitPointerLock?.();transition('playing');
    void audio.current.start();if(musicOn&&backgroundAudio.current)void backgroundAudio.current.play().catch(()=>{});
  }

  useEffect(() => {
    const blur = () => { if (modeRef.current === 'playing') { transition('paused'); document.exitPointerLock?.(); } };
    const visibility = () => { if (document.hidden) blur(); };
    const key = (e: KeyboardEvent) => {
      if(e.code==='Tab' && (modeRef.current==='paused' || modeRef.current==='inspecting')){
        const dialog=surface.current?.querySelector('[role="dialog"]');
        const focusable=dialog?.querySelectorAll<HTMLButtonElement>('button:not(:disabled),select:not(:disabled),a[href],input:not(:disabled),[tabindex="0"]');
        if(focusable?.length){
          const first=focusable[0],last=focusable[focusable.length-1];
          if(!dialog?.contains(document.activeElement)){e.preventDefault();first.focus();}
          else if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
          else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
        }
        return;
      }
      if(e.code==='KeyM'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!(e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,[contenteditable="true"]'))){
        if(modeRef.current==='playing')openMap();else if(modeRef.current==='paused'){setHintsOpen(false);setMapOpen(v=>!v);}return;
      }
      if(e.code==='KeyR'&&modeRef.current==='playing'&&!e.repeat){input.current.relocate={x:pose.current.x,z:pose.current.z,yaw:0};return;}
      if (e.code === 'Escape') {setMapOpen(false);setHintsOpen(false);
        if (modeRef.current === 'inspecting') {setGameView(null);transition('playing');} else if(modeRef.current==='paused')transition('playing');else pause();
        return;
      }
      if (e.target instanceof HTMLElement && e.target.closest('input,textarea,[contenteditable="true"]')) return;
      if (e.code === 'KeyE' && !e.repeat) { e.preventDefault(); inspect(); }
    };
    const resize = () => {const drag=mouseDrag.current;mouseDrag.current=null;if(drag&&drag.element.hasPointerCapture(drag.id))drag.element.releasePointerCapture(drag.id);clearInput(input.current);};
    window.addEventListener('blur',blur); window.addEventListener('resize',resize);
    document.addEventListener('visibilitychange',visibility);

    document.addEventListener('keydown',key);
    const sound = audio.current;
    const sharedInput = input.current;
    return () => {
      clearInput(sharedInput); sound.close(); document.exitPointerLock?.();
      window.removeEventListener('blur',blur); window.removeEventListener('resize',resize);
      document.removeEventListener('visibilitychange',visibility);

      document.removeEventListener('keydown',key);
    };
  },[inspect,pause,transition,openMap]);

  useEffect(() => {
    if (mode === 'entering' || mode === 'paused'&&!mapOpen&&!hintsOpen) primaryButton.current?.focus();
    else if (mode === 'playing') { primaryButton.current?.blur(); surface.current?.focus({preventScroll:true}); }
  },[mode,mapOpen,hintsOpen]);

  return <main ref={surface} className={`gift-experience gift-mode-${mode} ${walking?'gift-free-walk':'gift-simple-mode'}`} tabIndex={-1}
    onPointerDown={e => {
      input.current.inputMode = e.pointerType === 'touch' ? 'touch' : 'mouse';
      if(e.pointerType==='touch')setForcedTouch(true);
      if (modeRef.current === 'playing' && (!walking||dragLook) && (e.pointerType === 'mouse'||!walking) && e.button===0 && !document.pointerLockElement && e.target instanceof HTMLCanvasElement) {
        mouseDrag.current = {id:e.pointerId,x:e.clientX,y:e.clientY,travel:0,element:e.target};
        e.target.setPointerCapture(e.pointerId);
      }
    }}
    onPointerMove={e => {
      const drag = mouseDrag.current;
      if (!drag || drag.id !== e.pointerId || modeRef.current !== 'playing') return;
      if(e.buttons!==1){mouseDrag.current=null;if(drag.element.hasPointerCapture(e.pointerId))drag.element.releasePointerCapture(e.pointerId);return;}
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      drag.travel+=Math.hypot(dx,dy); drag.x=e.clientX; drag.y=e.clientY;
      const delta=pointerLookDelta(dx,dy);input.current.yaw+=delta.yaw; input.current.pitch+=delta.pitch;
    }}
    onPointerUp={e => {
      const drag=mouseDrag.current;
      if (drag?.id === e.pointerId) {
        if (drag.element.hasPointerCapture(e.pointerId)) drag.element.releasePointerCapture(e.pointerId);
        if (drag.travel > 8) ignoreClickUntil.current=performance.now()+100;
        mouseDrag.current=null;
      }
    }}
    onPointerCancel={e => { if(mouseDrag.current?.id===e.pointerId){mouseDrag.current=null;clearInput(input.current);} }}
    onLostPointerCapture={e => { if(mouseDrag.current?.id===e.pointerId){mouseDrag.current=null;input.current.yaw=input.current.pitch=0;} }}
    onClick={e => {
      if (e.target instanceof HTMLCanvasElement && performance.now()>ignoreClickUntil.current) inspect();
    }}>
    <div className="gift-scene"><GiftErrorBoundary key={generation} onError={onContextLost}>
      {canRender && mode!=='error' && <GiftScene input={input} pose={pose} walking={walking} onSelect={id=>openItemRef.current(id)} playing={mode==='playing'} highlighted={near && mode==='playing'} nearId={nearId} loadedRooms={loadedRooms} content={content} media={media} collected={collected} discovered={discovered} unlocked={unlocked} onCollect={onCollect} onReady={onReady} onNear={onNear} onRoom={onRoom} onStep={onStep} onContextLost={onContextLost} onProgress={onProgress} />}
    </GiftErrorBoundary></div>
    <header className="gift-topline"><span className="gift-wordmark">little world<span aria-hidden="true"> ✳</span></span>
      {mode==='playing' && <div className="gift-hud-actions">
        <span className="gift-hearts" aria-label={`${collected.length} of ${allHearts.length} hearts collected`}>♥ {collected.length}<span> / {allHearts.length}</span>{pickup>0&&<i key={pickup} className="gift-pickup" aria-hidden="true">+1</i>}</span>
        <button onClick={() => { const next=!muted; setMuted(next); audio.current.setMuted(next); }} aria-label={muted?'Turn sound on':'Mute sound'} aria-pressed={muted}>{muted?'Sound off':'Sound on'}</button>
        <button onClick={openMap} aria-label="Map and hints">Map</button>
        <button onClick={openHints}>Hint</button>
        <button onClick={pause}>Menu</button>
      </div>}
    </header>
    {(mode==='loading' || mode==='entering') && <section className="gift-intro" aria-labelledby="gift-title">
      <p className="gift-kicker">A PLACE TO WANDER</p>
      <h1 id="gift-title">A little world<br />for you<span>.</span></h1>
      <p>Take your time. Something lovely is waiting around the corner.</p>
      <button ref={primaryButton} className="gift-button" disabled={mode==='loading'} onClick={() => visitRoom(0)}>{mode==='loading'?'Opening your world':'Step inside'} <span aria-hidden="true">↗</span></button>
      <p className="gift-note">{demo?'A work in progress, filled with placeholders for now.':`A little journey, just for ${content.recipient}.`}</p>
      {mode==='loading' && <GiftLoading progress={progress} />}
    </section>}
    {mode==='playing' && <>
      <GalleryMap onVisitRoom={visitRoom} pose={pose} room={currentRoom} content={content} clues={gameState.clues} unlocked={unlocked} onOpen={openMap} onClose={()=>{}} onRecover={()=>{}} onRecenter={()=>{}} goal={navigationGoal} onGoal={setNavigationGoal}/>
      {walking&&<div className={`gift-reticle ${near?'is-near':''}`} aria-hidden="true" />}
      <div className="gift-room-label"><span>{currentRoom===0?'STEP INSIDE':currentRoom===7?'A LITTLE EXTRA':currentRoom===6?'JUST FOR YOU':`${currentRoom} / 5 MEMORIES`}</span><p>{content.rooms[allRooms[currentRoom].id]?.title??allRooms[currentRoom].title}</p><small>{content.rooms[allRooms[currentRoom].id]?.dateLabel??allRooms[currentRoom].dateLabel}</small></div>
      {walking&&!touchMode&&<div className="gift-desktop-hint">W A S D to move · Drag to look · E to open · Esc to pause</div>}
      {walking&&near&&!touchMode&&<button className="gift-interact" onClick={inspect}>Open this memory</button>}
      {walking&&touchMode&&<TouchControls input={input} near={near} onInteract={inspect}/>}

    </>}
    {mode==='paused'&&hintsOpen&&<div className="gift-overlay"><section className="gift-dialog gift-hints-dialog" role="dialog" aria-modal="true" aria-labelledby="gift-hints-title"><button autoFocus className="gift-close" onClick={()=>enter()} aria-label="Close hint">×</button><p className="gift-kicker">A LITTLE HELP</p><h2 id="gift-hints-title">Take your time.</h2><p>{walking?'Walk with WASD on a laptop or the joystick on your phone. Drag to look, and tap an exhibit to open it.':'Drag to look and tap an exhibit to open it.'}</p><div className="gift-hint-shortcuts">
        <p>Open a memory or activity below, or use a room shortcut.</p>
        <div className="gift-room-exhibits" aria-label="Memories and activities in this room">{roomItems.filter(item=>!['letter','bonus'].includes(item.kind)).map((item,index)=><button key={item.id} onClick={()=>{setHintsOpen(false);transition('playing');ignoreClickUntil.current=0;openItemRef.current(item.id);}}>{item.kind==='photo'?`Photo ${roomItems.filter(i=>i.kind==='photo').findIndex(i=>i.id===item.id)+1}`:item.kind==='video'?'Watch film':item.kind==='clue'?'Memory clue':item.id==='quiz'?'Play quiz':item.id==='puzzle'?'Photo puzzle':item.id==='box'?'Keepsake box':`Memory ${index+1}`}</button>)}</div>
        <nav className="gift-room-navigation" aria-label="Move between rooms"><button disabled={currentRoom===0} onClick={()=>visitRoom(currentRoom===7?6:currentRoom-1)}>← Previous room</button><span>{currentRoom===7?'Bonus':`${currentRoom+1} / 7`}</span><button className="gift-next-room" onClick={()=>{if(currentRoom>=6){setHintsOpen(false);transition('playing');ignoreClickUntil.current=0;openItemRef.current(currentRoom===7?'bonus-message':'final-letter');}else visitRoom(currentRoom+1);}}>{currentRoom===6?'Read your letter':currentRoom===7?'Read bonus message':'Next room →'}</button></nav>
        {currentRoom===6&&unlocked&&<button className="gift-bonus-link" onClick={()=>visitRoom(7)}>Visit the bonus room</button>}
      </div><button className="gift-control-choice" onClick={()=>enter()}>Back to exploring</button></section></div>}
    {mode==='paused'&&mapOpen&&<div className="gift-overlay"><GalleryMap expanded onVisitRoom={visitRoom} pose={pose} room={currentRoom} content={content} clues={gameState.clues} unlocked={unlocked} onOpen={openMap} goal={navigationGoal} onGoal={setNavigationGoal} onClose={()=>{setMapOpen(false);enter();}} onRecenter={()=>{input.current.relocate={x:pose.current.x,z:pose.current.z,yaw:0};}} onRecover={()=>{input.current.relocate=safeRoomEntry(currentRoom,unlocked);setMapOpen(false);enter();}}/></div>}
    {mode==='paused'&&!mapOpen&&!hintsOpen && <div className="gift-overlay"><section className="gift-dialog" role="dialog" aria-modal="true" aria-labelledby="gift-pause-title">
      <p className="gift-kicker">NO HURRY</p><h2 id="gift-pause-title">A little breather.</h2>
      <p>Explore at your own pace. Hint has the room shortcuts if you need them.</p>
      <button ref={primaryButton} className="gift-button" onClick={() => enter()}>Back to the gallery <span aria-hidden="true">↗</span></button>
      <button className="gift-control-choice" onClick={openMap}>Map & rooms</button>
      {content.games&&<button className="gift-control-choice" onClick={()=>{setInspecting(null);setGameView('keepsakes');transition('inspecting');}}>{content.games.clues?.length?'Keepsakes & clues':'Keepsakes'}</button>}
      <details className="gift-more-controls"><summary>More options</summary><label><input type="checkbox" checked={walking} onChange={e=>{clearInput(input.current);setWalking(e.target.checked);}}/> Walk around freely</label><label><input type="checkbox" checked={musicOn} onChange={e=>setMusicOn(e.target.checked)}/> Background music</label>{walking&&<button className="gift-control-choice" onClick={()=>{setForcedTouch(!touchMode);input.current.inputMode=touchMode?'mouse':'touch';}}>{touchMode?'Use mouse controls':'Use touch controls'}</button>}<button className="gift-control-choice" onClick={()=>{input.current.relocate=safeRoomEntry(currentRoom,unlocked);enter();}}>Reset my position</button></details>
    </section></div>}
    {mode==='inspecting'&&gameView&&content.games&&<div className="gift-overlay"><Suspense fallback={<section className="gift-dialog" role="dialog" aria-modal="true" aria-label="Opening activity"><p role="status">Opening this little activity…</p><button autoFocus className="gift-button" onClick={()=>{setGameView(null);transition('paused');}}>Back to the gallery</button></section>}><GameViewer key={gameView} id={gameView} games={content.games} state={gameState} update={setGameState} media={media} onClose={()=>{setGameView(null);enter();}}/></Suspense></div>}
    {mode==='inspecting'&&inspecting&&<div className="gift-overlay">
      {inspecting.kind==='letter'||inspecting.kind==='bonus'?<LetterViewer key={inspecting.id} title={inspecting.kind==='bonus'?content.bonus.title:content.letter.title} body={inspecting.kind==='bonus'?content.bonus.body:content.letter.body} signature={inspecting.kind==='bonus'?'':content.letter.signature} onClose={()=>enter()} onComplete={onLetterComplete}/>:inspecting.kind==='egg'||inspecting.kind==='door'?<section className="gift-dialog" role="dialog" aria-modal="true" aria-label="A little discovery"><button autoFocus className="gift-close" onClick={()=>enter()} aria-label="Close discovery">×</button><p className="gift-kicker">A LITTLE DISCOVERY</p><h2>{inspecting.kind==='door'?(unlocked?'The door is open.':'For the curious.'):'You found something.'}</h2><p>{inspecting.kind==='door'?(unlocked?'All twenty hearts. Your extra little surprise is waiting inside.':`Find ${allHearts.length-collected.length} more hearts to open this bonus room. Your letter is waiting in this room, with or without them.`):inspecting.caption}</p></section>:<MemoryViewer item={inspecting} content={content} media={media} onClose={()=>enter()}/>}
    </div>}
    {mode==='error' && <div className="gift-overlay"><section className="gift-dialog" role="alert"><h2>A small detour.</h2><p>{errorMessage}</p><button className="gift-button" onClick={()=>void retry()}>Try again</button><button className="gift-control-choice" onClick={()=>window.location.reload()}>Refresh page</button></section></div>}
    {mode!=='playing' && <button className="gift-exit" onClick={() => window.location.assign('/')}>Leave the world</button>}
    {musicUrl&&<audio ref={backgroundAudio} src={musicUrl} loop preload="metadata"/>}
  </main>;
}
