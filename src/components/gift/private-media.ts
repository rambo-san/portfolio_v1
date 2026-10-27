'use client';

import { initializeApp, getApps } from 'firebase/app';
import { getAuth, browserSessionPersistence, setPersistence } from 'firebase/auth';
import { getStorage, getBlob, ref } from 'firebase/storage';
import { assertPrivatePath, parseGiftContent } from './content';
import {SessionBlobCache} from './media-cache';

let servicesPromise:ReturnType<typeof initializeServices>|undefined;
async function initializeServices(){
  const {default:portfolioApp}=await import('@/lib/firebase/config');
  const app=getApps().find(a=>a.name==='birthday-gift')??initializeApp(portfolioApp.options,'birthday-gift');
  const auth=getAuth(app),storage=getStorage(app);
  await setPersistence(auth,browserSessionPersistence);
  return {auth,storage};
}
export function giftServices(){return servicesPromise??=initializeServices();}

export class PrivateMediaStore {
  private disposed=false;
  private cache:SessionBlobCache;
  constructor(private readonly uid:string){this.cache=new SessionBlobCache(path=>this.blob(path));}
  async blob(path:string,maxBytes=20*1024*1024){
    assertPrivatePath(path,this.uid);
    const {auth,storage}=await giftServices();
    if(this.disposed || auth.currentUser?.uid!==this.uid)throw new Error('Please sign in again.');
    const result=await getBlob(ref(storage,path),maxBytes);
    if(this.disposed || auth.currentUser?.uid!==this.uid)throw new Error('This session has ended.');
    return result;
  }
  resolve(path:string){
    assertPrivatePath(path,this.uid);
    return this.cache.resolve(path);
  }
  async content(){
    const blob=await this.blob(`gift/${this.uid}/content.json`,1024*1024);
    return parseGiftContent(JSON.parse(await blob.text()),this.uid);
  }
  cachedUrls(){return this.cache.urls();}
  resetCache(){this.cache.reset();}
  dispose(){this.disposed=true;this.cache.dispose();}
}
