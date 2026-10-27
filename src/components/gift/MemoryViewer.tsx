'use client';

import Image from 'next/image';
import {useRef,useEffect,useState} from 'react';
import {useMemoryUrl} from './MemoryDisplay';
import type {WorldItem} from './rooms';
import type {GiftContent} from './content';
import type {PrivateMediaStore} from './private-media';

export function MemoryViewer({item,content,media,onClose}:{item:WorldItem;content:GiftContent;media?:PrivateMediaStore;onClose:()=>void}){
  const {url,error}=useMemoryUrl(item,content,media);
  const video=useRef<HTMLVideoElement>(null);
  const [videoError,setVideoError]=useState(false);
  const close=useRef<HTMLButtonElement>(null);useEffect(()=>{close.current?.focus();},[]);
  useEffect(()=>{const element=video.current;return()=>{if(element){element.pause();element.removeAttribute('src');element.load();}};},[url]);
  const caption=content.rooms[item.roomId]?.items[item.id]?.caption??item.caption;
  return <section className="gift-viewer" role="dialog" aria-modal="true" aria-label="Memory viewer">
    <button ref={close} className="gift-close" onClick={onClose} aria-label="Close memory">×</button>
    {error?<p>This memory could not load. Close and try again.</p>:!url?<p>{media?'This memory has not been added yet.':'Opening this little moment…'}</p>:item.kind==='video'?<><video ref={video} src={url} controls playsInline preload="metadata" aria-label={caption} onError={()=>setVideoError(true)}/>{videoError&&<p>This browser could not play the video. You can close it and continue exploring.</p>}</>:<Image src={url} alt={caption} width={1024} height={1280} unoptimized/>}
    <p>{caption}</p>
  </section>;
}
