import test from'node:test';import assert from'node:assert/strict';
import{SessionBlobCache}from'./media-cache.ts';
test('session cache deduplicates downloads and revokes URLs on sign-out',async()=>{
  let calls=0;const cache=new SessionBlobCache(async()=>{calls++;return new Blob(['fixture']);});
  const [one,two]=await Promise.all([cache.resolve('photo'),cache.resolve('photo')]);
  assert.equal(one,two);assert.equal(calls,1);assert.equal(await(await fetch(one)).text(),'fixture');
  cache.dispose();assert.deepEqual(cache.urls(),[]);await assert.rejects(fetch(one));await assert.rejects(cache.resolve('photo'));
});
test('late downloads cannot publish an object URL after reset',async()=>{
  let finish;const cache=new SessionBlobCache(()=>new Promise(resolve=>{finish=resolve;}));
  const request=cache.resolve('photo');const rejected=assert.rejects(request,/ended/);
  cache.reset();finish(new Blob(['late']));await rejected;assert.deepEqual(cache.urls(),[]);cache.dispose();
});
test('an old rejection does not evict a newer retry for the same path',async()=>{
  const finishes=[];const cache=new SessionBlobCache(()=>new Promise(resolve=>finishes.push(resolve)));
  const old=cache.resolve('same');const rejected=assert.rejects(old,/ended/);cache.reset();const fresh=cache.resolve('same');
  finishes[0](new Blob(['old']));await rejected;assert.equal(cache.resolve('same'),fresh);
  finishes[1](new Blob(['new']));assert.equal(await(await fetch(await fresh)).text(),'new');cache.dispose();
});
