'use client';

import { useCallback, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { createInput } from './controller';

const GiftScene = dynamic(() => import('./GiftScene'), { ssr: false });

export function GiftExperience() {
  const [entered, setEntered] = useState(false);
  const input = useRef(createInput());
  const noop = useCallback(() => {}, []);
  return <main className="gift-experience">
    <div className="gift-scene"><GiftScene input={input} playing={false} highlighted={false} onReady={noop} onNear={noop} onStep={noop} onContextLost={noop} /></div>
    <div className="gift-intro">
      <p className="gift-kicker">A PLACE TO WANDER</p>
      <h1>A little world<br />for you<span>.</span></h1>
      <p>Take your time. Something lovely is waiting around the corner.</p>
      <button className="gift-button" onClick={() => setEntered(true)}>{entered ? 'Your world is taking shape' : 'Step inside'} <span aria-hidden="true">↗</span></button>
      <p className="gift-note">A work in progress, filled with placeholders for now.</p>
    </div>
    <button className="gift-exit" onClick={() => window.location.assign('/')}>Leave the world</button>
  </main>;
}
