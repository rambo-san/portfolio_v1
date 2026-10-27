'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { GiftExperience } from './GiftExperience';
import { demoContent, type GiftContent } from './content';
import type { PrivateMediaStore } from './private-media';

export function GiftGate({recipientUid,configured,allowDemo}:{recipientUid:string;configured:boolean;allowDemo:boolean}){
  const [demo,setDemo]=useState(false);
  const [session,setSession]=useState<{content:GiftContent;media:PrivateMediaStore}|null>(null);
  const [pending,setPending]=useState(configured);
  const [error,setError]=useState('');
  const [attempt,setAttempt]=useState(0);
  const [email,setEmail]=useState('');const [password,setPassword]=useState('');
  const ownedStore=useRef<PrivateMediaStore|null>(null);
  useEffect(()=>{
    if(!configured)return;
    let active=true,version=0;let unsubscribe:(()=>void)|undefined;
    void (async()=>{
      const sdk=await import('./private-media');
      const {onAuthStateChanged}=await import('firebase/auth');
      const {auth}=await sdk.giftServices();
      if(!active)return;
      unsubscribe=onAuthStateChanged(auth,async user=>{
        const requestVersion=++version;
        ownedStore.current?.dispose();ownedStore.current=null;setSession(null);setError('');
        if(!user){setPending(false);return;}
        if(user.uid!==recipientUid){
          setPending(false);setError('This account cannot open this gift.');return;
        }
        setPending(true);
        const media=new sdk.PrivateMediaStore(recipientUid);ownedStore.current=media;
        try{
          const content=await media.content();
          if(active&&version===requestVersion){setSession({content,media});setPending(false);}
          else media.dispose();
        }catch{
          media.dispose();
          if(active&&version===requestVersion){setPending(false);setError('Your memories could not open. Please sign in again or try later.');}
        }
      });
    })().catch(()=>{if(active){setPending(false);setError('Sign-in is unavailable. Please try again later.');}});
    return()=>{active=false;version++;unsubscribe?.();ownedStore.current?.dispose();ownedStore.current=null;};
  },[configured,recipientUid,attempt]);

  async function login(e:FormEvent){
    e.preventDefault();if(!configured||pending)return;setPending(true);setError('');
    try{
      const {giftServices}=await import('./private-media');const {signInWithEmailAndPassword}=await import('firebase/auth');
      const {auth}=await giftServices();await signInWithEmailAndPassword(auth,email.trim(),password);setPassword('');
    }catch{setPending(false);setPassword('');setError('That sign-in did not work. Please check your details and try again.');}
  }
  async function logout(){
    ownedStore.current?.dispose();ownedStore.current=null;setSession(null);setPassword('');
    const {giftServices}=await import('./private-media');const {signOut}=await import('firebase/auth');
    const {auth}=await giftServices();await signOut(auth);
  }

  if(demo)return <><div className="gift-preview-banner">Placeholder preview · no personal content<button onClick={()=>setDemo(false)}>Leave preview</button></div><GiftExperience content={demoContent} demo /></>;
  if(session)return <><button className="gift-signout" onClick={()=>void logout()}>Sign out</button><GiftExperience key={recipientUid} content={session.content} media={session.media} /></>;
  return <main className="gift-gate"><section className="gift-gate-panel">
    <p className="gift-kicker">SOMETHING JUST FOR YOU</p><h1>A private<br />little world<span>.</span></h1>
    {configured?<><p>Sign in to step inside your memories.</p><form onSubmit={e=>void login(e)}>
      <label>Email<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} disabled={pending}/></label>
      <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} disabled={pending}/></label>
      <button className="gift-button" disabled={pending} type="submit">{pending?'Opening your gift…':'Open my gift'}<span aria-hidden="true">↗</span></button>
    </form></>:<p>{allowDemo?'A small preview while the real memories are being prepared.':'This little world is still being prepared. Please come back soon.'}</p>}
    {error&&<><p className="gift-form-error" role="alert">{error}</p>{configured&&<button className="gift-control-choice" onClick={()=>{setPending(true);setError('');setAttempt(value=>value+1);}}>Try opening again</button>}</>}
    {!configured&&allowDemo&&<button className="gift-button" onClick={()=>setDemo(true)}>Explore the preview<span aria-hidden="true">↗</span></button>}
    {!configured&&allowDemo&&<p className="gift-note">Only synthetic art and editable placeholder words. Your private gift will require sign-in.</p>}
  </section></main>;
}
