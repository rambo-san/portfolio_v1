'use client';

import { useState } from 'react';

export function GiftExperience() {
  const [entered, setEntered] = useState(false);
  return <main className="gift-experience">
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
