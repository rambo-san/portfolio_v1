'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { clearInput, createInput, type ExperienceMode } from './controller';
import { createFootsteps } from './audio';
import { firstRoom } from './rooms';

const GiftScene = dynamic(() => import('./GiftScene'), { ssr: false });

export function GiftExperience() {
  const [mode,setMode] = useState<ExperienceMode>('loading');
  const modeRef = useRef<ExperienceMode>('loading');
  const input = useRef(createInput());
  const surface = useRef<HTMLElement>(null);
  const primaryButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const audio = useRef(createFootsteps());
  const ignoreClickUntil = useRef(0);
  const mouseDrag = useRef<{id:number;x:number;y:number;travel:number}|null>(null);
  const nearRef = useRef(false);
  const [near,setNear] = useState(false);
  const [muted,setMuted] = useState(false);
  const [notice,setNotice] = useState('');
  const [dragLook,setDragLook] = useState(false);

  const transition = useCallback((next: ExperienceMode) => {
    clearInput(input.current); mouseDrag.current = null;
    modeRef.current = next; setMode(next);
  },[]);
  const onReady = useCallback(() => { if (modeRef.current === 'loading') transition('entering'); },[transition]);
  const onNear = useCallback((value: boolean) => { nearRef.current=value; setNear(value); },[]);
  const onStep = useCallback(() => audio.current.step(),[]);
  const onContextLost = useCallback(() => {
    transition('error'); document.exitPointerLock?.();
  },[transition]);
  const inspect = useCallback(() => {
    if (modeRef.current !== 'playing' || !nearRef.current) return;
    transition('inspecting'); document.exitPointerLock?.();
  },[transition]);
  const pause = useCallback(() => {
    if (modeRef.current !== 'playing') return;
    transition('paused'); document.exitPointerLock?.();
  },[transition]);

  function enter(fallback = false) {
    ignoreClickUntil.current = performance.now()+350;
    setNotice(''); setDragLook(fallback);
    transition('playing');
    void audio.current.start();
    if (input.current.inputMode === 'touch' || fallback) return;
    try {
      const requested = surface.current?.requestPointerLock();
      requested?.catch(() => {
        if (modeRef.current === 'playing') {
          setNotice('Mouse lock is unavailable here. You can drag to look instead.');
          transition('paused'); setDragLook(true);
        }
      });
    } catch {
      setNotice('Mouse lock is unavailable here. You can drag to look instead.');
      transition('paused'); setDragLook(true);
    }
  }

  useEffect(() => {
    const locked = () => {
      if (!document.pointerLockElement && modeRef.current === 'playing') transition('paused');
    };
    const lockError = () => {
      if (modeRef.current !== 'playing') return;
      setNotice('Mouse lock is unavailable here. You can drag to look instead.');
      transition('paused'); setDragLook(true);
    };
    const blur = () => { if (modeRef.current === 'playing') { transition('paused'); document.exitPointerLock?.(); } };
    const visibility = () => { if (document.hidden) blur(); };
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('button,input,textarea,[contenteditable="true"]')) return;
      if (e.code === 'KeyE' && !e.repeat) { e.preventDefault(); inspect(); }
      if (e.code === 'Escape') {
        if (modeRef.current === 'inspecting') transition('paused'); else pause();
      }
    };
    const resize = () => { clearInput(input.current); mouseDrag.current = null; };
    window.addEventListener('blur',blur); window.addEventListener('resize',resize);
    document.addEventListener('visibilitychange',visibility);
    document.addEventListener('pointerlockchange',locked); document.addEventListener('pointerlockerror',lockError);
    document.addEventListener('keydown',key);
    const sound = audio.current;
    const sharedInput = input.current;
    return () => {
      clearInput(sharedInput); sound.close(); document.exitPointerLock?.();
      window.removeEventListener('blur',blur); window.removeEventListener('resize',resize);
      document.removeEventListener('visibilitychange',visibility);
      document.removeEventListener('pointerlockchange',locked); document.removeEventListener('pointerlockerror',lockError);
      document.removeEventListener('keydown',key);
    };
  },[inspect,pause,transition]);

  useEffect(() => {
    if (mode === 'inspecting') closeButton.current?.focus();
    else if (mode === 'entering' || mode === 'paused') primaryButton.current?.focus();
    else if (mode === 'playing') { primaryButton.current?.blur(); surface.current?.focus({preventScroll:true}); }
  },[mode]);

  return <main ref={surface} className={`gift-experience gift-mode-${mode}`} tabIndex={-1}
    onPointerDown={e => {
      input.current.inputMode = e.pointerType === 'touch' ? 'touch' : 'mouse';
      if (modeRef.current === 'playing' && dragLook && e.pointerType === 'mouse' && e.target instanceof HTMLCanvasElement) {
        mouseDrag.current = {id:e.pointerId,x:e.clientX,y:e.clientY,travel:0};
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    }}
    onPointerMove={e => {
      const drag = mouseDrag.current;
      if (!drag || drag.id !== e.pointerId || modeRef.current !== 'playing') return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      drag.travel+=Math.hypot(dx,dy); drag.x=e.clientX; drag.y=e.clientY;
      input.current.yaw-=dx*.004; input.current.pitch-=dy*.004;
    }}
    onPointerUp={e => {
      const drag=mouseDrag.current;
      if (drag?.id === e.pointerId) {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
        if (drag.travel > 8) ignoreClickUntil.current=performance.now()+100;
        mouseDrag.current=null;
      }
    }}
    onPointerCancel={() => { mouseDrag.current=null; clearInput(input.current); }}
    onClick={e => {
      if (e.target instanceof HTMLCanvasElement && performance.now()>ignoreClickUntil.current) inspect();
    }}>
    <div className="gift-scene"><GiftScene input={input} playing={mode==='playing'} highlighted={near && mode==='playing'} onReady={onReady} onNear={onNear} onStep={onStep} onContextLost={onContextLost} /></div>
    <header className="gift-topline"><span className="gift-wordmark">little world<span aria-hidden="true"> ✳</span></span>
      {mode==='playing' && <div className="gift-hud-actions">
        <button onClick={() => { const next=!muted; setMuted(next); audio.current.setMuted(next); }} aria-label={muted?'Turn sound on':'Mute sound'} aria-pressed={muted}>{muted?'Sound off':'Sound on'}</button>
        <button onClick={pause}>Pause <span aria-hidden="true">Ⅱ</span></button>
      </div>}
    </header>
    {(mode==='loading' || mode==='entering') && <section className="gift-intro" aria-labelledby="gift-title">
      <p className="gift-kicker">A PLACE TO WANDER</p>
      <h1 id="gift-title">A little world<br />for you<span>.</span></h1>
      <p>Take your time. Something lovely is waiting around the corner.</p>
      <button ref={primaryButton} className="gift-button" disabled={mode==='loading'} onClick={() => enter()}>{mode==='loading'?'Opening your world':'Step inside'} <span aria-hidden="true">↗</span></button>
      <p className="gift-note">A work in progress, filled with placeholders for now.</p>
    </section>}
    {mode==='playing' && <>
      <div className={`gift-reticle ${near?'is-near':''}`} aria-hidden="true" />
      <div className="gift-room-label"><span>YOU ARE HERE</span><p>{firstRoom.title}</p></div>
      <div className="gift-desktop-hint">W A S D to move <span>·</span> {dragLook?'Drag to look':'Mouse to look'} <span>·</span> Esc to pause</div>
      {near && <button className="gift-interact" onClick={inspect}><kbd>E</kbd> Take a closer look</button>}
    </>}
    {mode==='paused' && <div className="gift-overlay"><section className="gift-dialog" role="dialog" aria-modal="true" aria-labelledby="gift-pause-title">
      <p className="gift-kicker">NO HURRY</p><h2 id="gift-pause-title">A little breather.</h2>
      <p>{notice || 'Your world will be right here when you are ready.'}</p>
      <button ref={primaryButton} className="gift-button" onClick={() => enter(dragLook)}>{dragLook?'Continue with drag look':'Back to exploring'} <span aria-hidden="true">↗</span></button>
    </section></div>}
    {mode==='inspecting' && <div className="gift-overlay"><section className="gift-dialog gift-memory" role="dialog" aria-modal="true" aria-labelledby="gift-memory-title">
      <button ref={closeButton} className="gift-close" onClick={() => transition('paused')} aria-label="Close memory">×</button>
      <Image src={firstRoom.item.src} alt="Synthetic illustration of a sunny green landscape" width={256} height={320} unoptimized />
      <h2 id="gift-memory-title">A memory will go here.</h2><p>{firstRoom.item.caption}</p>
    </section></div>}
    {mode==='error' && <div className="gift-overlay"><section className="gift-dialog" role="alert"><h2>A small detour.</h2><p>The 3D view was interrupted. Refresh to try again.</p><button className="gift-button" onClick={() => window.location.reload()}>Try again</button></section></div>}
    {mode!=='playing' && <button className="gift-exit" onClick={() => window.location.assign('/')}>Leave the world</button>}
  </main>;
}
