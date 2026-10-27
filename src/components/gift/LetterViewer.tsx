'use client';

import {useEffect,useRef,useState} from 'react';

export function LetterViewer({title,body,signature,onClose,onComplete}:{title:string;body:string;signature:string;onClose:()=>void;onComplete:()=>void}){
  const [visible,setVisible]=useState(0);const close=useRef<HTMLButtonElement>(null);const celebrated=useRef(false);
  useEffect(()=>{
    close.current?.focus();
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){queueMicrotask(()=>setVisible(body.length));return;}
    const timer=setInterval(()=>setVisible(n=>{if(n+3>=body.length)clearInterval(timer);return Math.min(body.length,n+3);}),20);
    return()=>clearInterval(timer);
  },[body]);
  const complete=visible>=body.length;
  useEffect(()=>{if(complete&&!celebrated.current){celebrated.current=true;onComplete();}},[complete,onComplete]);
  return <section className="gift-letter" role="dialog" aria-modal="true" aria-labelledby="gift-letter-title">
    <button ref={close} className="gift-close" onClick={onClose} aria-label="Close letter">×</button>
    <p className="gift-kicker">JUST FOR YOU</p><h2 id="gift-letter-title">{title}</h2>
    <div className="gift-letter-body" aria-hidden="true">{body.slice(0,visible)}{!complete&&<span className="gift-type-cursor" aria-hidden="true">|</span>}</div>
    <div className="gift-sr-only">{body}</div>
    {complete?<p className="gift-signature">{signature}</p>:<button className="gift-control-choice" onClick={()=>setVisible(body.length)}>Reveal full letter</button>}
    {complete&&<div className="gift-confetti" aria-hidden="true">{Array.from({length:28},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,background:['#f16d65','#c9b6ed','#83b89d','#e9bb58'][i%4],animationDelay:`${(i%7)*.08}s`,transform:`rotate(${i*43}deg)`}}/>)}</div>}
  </section>;
}
