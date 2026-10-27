/** Session-scoped object URLs. Reset invalidates in-flight work as well as ready media. */
export class SessionBlobCache {
  private pending=new Map<string,Promise<string>>();
  private owned=new Set<string>();
  private revision=0;
  private disposed=false;
  private readonly load:(path:string)=>Promise<Blob>;
  constructor(load:(path:string)=>Promise<Blob>){this.load=load;}
  resolve(path:string):Promise<string>{
    if(this.disposed)return Promise.reject(new Error('This media session has ended.'));
    const cached=this.pending.get(path);if(cached)return cached;
    const revision=this.revision;
    const request=this.load(path).then(blob=>{
      if(this.disposed||revision!==this.revision)throw new Error('This media attempt has ended.');
      const url=URL.createObjectURL(blob);this.owned.add(url);return url;
    }).catch(error=>{if(this.pending.get(path)===request)this.pending.delete(path);throw error;});
    this.pending.set(path,request);return request;
  }
  urls(){return [...this.owned];}
  reset(){this.revision++;for(const url of this.owned)URL.revokeObjectURL(url);this.owned.clear();this.pending.clear();}
  dispose(){this.disposed=true;this.reset();}
}
