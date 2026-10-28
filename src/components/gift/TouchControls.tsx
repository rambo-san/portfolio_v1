'use client';

/* eslint-disable react-hooks/immutability -- Pointer events intentionally update the shared imperative controller ref and joystick DOM, not React props/state values. */

import { useCallback, useEffect, useRef, type MutableRefObject } from 'react';
import { clearInput,pointerLookDelta, type GiftInput } from './controller';

export function TouchControls({ input, near, onInteract }: {
  input: MutableRefObject<GiftInput>; near: boolean; onInteract: () => void;
}) {
  const movePointer = useRef<number|null>(null);
  const lookPointer = useRef<{id:number;x:number;y:number;travel:number;start:number}|null>(null);
  const knob = useRef<HTMLDivElement>(null);
  const joystick = useRef<HTMLDivElement>(null);
  const lookZone = useRef<HTMLDivElement>(null);

  const reset = useCallback(() => {
    const move = movePointer.current, look = lookPointer.current?.id;
    movePointer.current = null; lookPointer.current = null;
    if (move !== null && joystick.current?.hasPointerCapture(move)) joystick.current.releasePointerCapture(move);
    if (look !== undefined && lookZone.current?.hasPointerCapture(look)) lookZone.current.releasePointerCapture(look);
    clearInput(input.current);
    if (knob.current) knob.current.style.transform='translate(0px,0px)';
  },[input]);

  useEffect(() => {
    const hidden = () => { if (document.hidden) reset(); };
    window.addEventListener('resize',reset); window.addEventListener('orientationchange',reset);
    window.addEventListener('blur',reset); document.addEventListener('visibilitychange',hidden);
    return () => {
      window.removeEventListener('resize',reset); window.removeEventListener('orientationchange',reset);
      window.removeEventListener('blur',reset); document.removeEventListener('visibilitychange',hidden); reset();
    };
  },[reset]);

  function stopMove(id: number) {
    if (movePointer.current !== id) return;
    movePointer.current = null;
    input.current.moveX=input.current.moveZ=0;
    if (knob.current) knob.current.style.transform='translate(0px,0px)';
  }
  function updateMove(x: number, y: number) {
    const bounds=joystick.current?.getBoundingClientRect();
    if (!bounds) return;
    const dx=x-(bounds.left+bounds.width/2),dy=y-(bounds.top+bounds.height/2);
    const distance=Math.hypot(dx,dy), factor=distance>40?40/distance:1;
    const nx=dx*factor,ny=dy*factor;
    input.current.moveX=distance<6?0:nx/40;
    input.current.moveZ=distance<6?0:ny/40;
    if (knob.current) knob.current.style.transform=`translate(${nx}px,${ny}px)`;
  }

  return <div className="gift-touch-controls">
    <div ref={lookZone} className="gift-look-zone" role="group" aria-label="Drag to look, tap to interact"
      onPointerDown={e => {
        if (lookPointer.current || e.button>0) return;
        e.preventDefault(); e.stopPropagation(); input.current.inputMode='touch';
        lookPointer.current={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0,start:performance.now()};
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e => {
        const p=lookPointer.current;
        if (!p || p.id!==e.pointerId) return;
        const dx=e.clientX-p.x,dy=e.clientY-p.y;
        p.travel+=Math.hypot(dx,dy); p.x=e.clientX;p.y=e.clientY;
        const delta=pointerLookDelta(dx,dy);input.current.yaw+=delta.yaw;input.current.pitch+=delta.pitch;
      }}
      onPointerUp={e => {
        const p=lookPointer.current;
        if (!p || p.id!==e.pointerId) return;
        lookPointer.current=null;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
        if (p.travel<8 && performance.now()-p.start<300) onInteract();
      }}
      onPointerCancel={e => { if (lookPointer.current?.id===e.pointerId) { lookPointer.current=null;input.current.yaw=input.current.pitch=0; } }}
      onLostPointerCapture={e => { if (lookPointer.current?.id===e.pointerId) {lookPointer.current=null;input.current.yaw=input.current.pitch=0;} }} />
    <div ref={joystick} className="gift-joystick" role="group" aria-label="Movement joystick"
      onPointerDown={e => {
        if (movePointer.current!==null || e.button>0) return;
        e.preventDefault();e.stopPropagation();input.current.inputMode='touch';
        movePointer.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);updateMove(e.clientX,e.clientY);
      }}
      onPointerMove={e => {if (movePointer.current===e.pointerId) updateMove(e.clientX,e.clientY);}}
      onPointerUp={e => {stopMove(e.pointerId);if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);}}
      onPointerCancel={e => stopMove(e.pointerId)} onLostPointerCapture={e => stopMove(e.pointerId)}>
      <div ref={knob} className="gift-joystick-knob" />
    </div>
    <span className="gift-touch-hint">Move here <span>Drag right to look</span></span>
    <button className="gift-touch-interact" disabled={!near} onClick={onInteract} aria-label="Interact with nearby memory">{near?'Look closer ↗':'Explore'}</button>
  </div>;
}
