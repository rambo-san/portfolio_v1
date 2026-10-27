'use client';

import { initializeApp, getApps } from 'firebase/app';
import { getAuth, browserSessionPersistence, setPersistence } from 'firebase/auth';
import { getStorage, getBlob, ref } from 'firebase/storage';
import { assertPrivatePath, parseGiftContent } from './content';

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
  private urls=new Map<string,Promise<string>>();
  private owned=new Set<string>();
  private disposed=false;
  private revision=0;
  constructor(private readonly uid:string){}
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
    let pending=this.urls.get(path);
    if(!pending){
      const revision=this.revision;
      pending=this.blob(path).then(blob=>{
        if(this.disposed||revision!==this.revision)throw new Error('This media attempt has ended.');
        const url=URL.createObjectURL(blob);this.owned.add(url);return url;
      }).catch(error=>{if(this.urls.get(path)===pending)this.urls.delete(path);throw error;});
      this.urls.set(path,pending);
    }
    return pending;
  }
  async content(){
    const blob=await this.blob(`gift/${this.uid}/content.json`,1024*1024);
    return parseGiftContent(JSON.parse(await blob.text()),this.uid);
  }
  cachedUrls(){return [...this.owned];}
  resetCache(){this.revision++;for(const url of this.owned)URL.revokeObjectURL(url);this.owned.clear();this.urls.clear();}
  dispose(){this.disposed=true;this.resetCache();}
}
